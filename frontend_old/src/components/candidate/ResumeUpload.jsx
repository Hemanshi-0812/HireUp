import React, { useState, useRef, useEffect } from 'react';
import api from '../../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { FileText, UploadCloud, X, FileCheck2, Loader2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const ResumeUpload = ({ onUploadSuccess }) => {
    const [file, setFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [loading, setLoading] = useState(false);
    const [parsedData, setParsedData] = useState(null);
    const [existingResumes, setExistingResumes] = useState([]);
    const fileInputRef = useRef(null);

    const fetchResumes = async () => {
        try {
            const res = await api.get('/resumes');
            setExistingResumes(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchResumes();
    }, []);

    const validateFile = (selectedFile) => {
        if (selectedFile && (selectedFile.type === 'application/pdf' || selectedFile.name.endsWith('.docx'))) {
            if (selectedFile.size > 5 * 1024 * 1024) {
                toast.error("File size exceeds 5MB limit.");
                return false;
            }
            return true;
        }
        toast.error('Please select a valid PDF or DOCX file.');
        return false;
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (validateFile(selectedFile)) setFile(selectedFile);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const selectedFile = e.dataTransfer.files[0];
        if (validateFile(selectedFile)) setFile(selectedFile);
    };

    const handleUpload = async () => {
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        setLoading(true);
        setParsedData(null);

        try {
            const res = await api.post('/resumes/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            toast.success('Resume uploaded successfully!');
            if (res.data.parsedData) {
                setParsedData(res.data.parsedData);
                toast.info("AI Analysis complete. Skills updated.");
            }
            if (onUploadSuccess) onUploadSuccess();
            fetchResumes();
            setFile(null);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to upload resume');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/resumes/${id}`);
            toast.success("Resume deleted.");
            fetchResumes();
        } catch (err) {
            toast.error("Failed to delete resume.");
        }
    };

    return (
        <div className="space-y-8 w-full max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div
                    className={`relative overflow-hidden rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-200 ${
                        isDragging ? 'border-primary bg-primary/10' : 'border-border bg-card hover:border-primary/50 hover:bg-accent/50'
                    }`}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => !file && fileInputRef.current.click()}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".pdf,.doc,.docx"
                    />

                    <AnimatePresence mode="wait">
                        {!file ? (
                            <motion.div
                                key="upload-prompt"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="flex flex-col items-center justify-center space-y-4 cursor-pointer"
                            >
                                <div className="rounded-full bg-primary/10 p-4 text-primary">
                                    <UploadCloud className="w-10 h-10" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-1">Click or drag file to upload</h3>
                                    <p className="text-sm text-muted-foreground">PDF or DOCX up to 5MB</p>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="file-selected"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="flex flex-col items-center justify-center space-y-4"
                            >
                                <div className="rounded-full bg-green-500/10 p-4 text-green-500 relative">
                                    <FileCheck2 className="w-10 h-10" />
                                    <button 
                                        onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                        className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 hover:bg-destructive/90"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-1 text-foreground">{file.name}</h3>
                                    <p className="text-sm text-muted-foreground">Ready to upload</p>
                                </div>
                                <Button 
                                    onClick={(e) => { e.stopPropagation(); handleUpload(); }} 
                                    disabled={loading} 
                                    variant="gradient"
                                    size="lg"
                                    className="mt-4 min-w-[200px]"
                                >
                                    {loading ? (
                                        <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...</>
                                    ) : (
                                        "Upload & Analyze"
                                    )}
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>

            {parsedData && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="overflow-hidden"
                >
                    <Card className="border-primary/20 bg-primary/5 shadow-lg">
                        <CardContent className="p-6">
                            <h4 className="text-lg font-semibold text-primary mb-3 flex items-center gap-2">
                                <FileCheck2 className="w-5 h-5" /> AI Analysis Complete
                            </h4>
                            <p className="text-sm text-muted-foreground mb-4">
                                We automatically extracted the following skills from your resume and updated your profile:
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {parsedData.skills && parsedData.skills.length > 0 ? (
                                    parsedData.skills.map((skill, idx) => (
                                        <span key={idx} className="bg-background text-foreground px-3 py-1 rounded-full text-xs border border-border shadow-sm">
                                            {skill}
                                        </span>
                                    ))
                                ) : (
                                    <span className="text-muted-foreground text-sm">No specific technical skills matched our list.</span>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            )}

            {existingResumes.length > 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="pt-6"
                >
                    <h4 className="text-xl font-semibold mb-4">Your Resumes</h4>
                    <div className="grid gap-4 md:grid-cols-2">
                        {existingResumes.map((res, i) => (
                            <motion.div 
                                key={res._id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="hover:shadow-md transition-shadow group overflow-hidden relative">
                                    <CardContent className="p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-4 overflow-hidden">
                                            <div className="bg-red-500/10 p-3 rounded-lg text-red-500 flex-shrink-0">
                                                <FileText className="w-6 h-6" />
                                            </div>
                                            <div className="overflow-hidden">
                                                <a href={res.fileUrl} target="_blank" rel="noreferrer" className="font-medium text-foreground hover:text-primary truncate block transition-colors">
                                                    {res.fileName}
                                                </a>
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    Uploaded {new Date(res.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <Button 
                                            variant="ghost" 
                                            size="icon" 
                                            onClick={() => handleDelete(res._id)}
                                            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </Button>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default ResumeUpload;
