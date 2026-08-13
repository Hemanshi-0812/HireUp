const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const { errorHandler, notFound } = require('./src/middlewares/errorMiddleware');
const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/authRoutes');
const candidateRoutes = require('./src/routes/candidateRoutes');
const recruiterRoutes = require('./src/routes/recruiterRoutes');
const adminRoutes = require('./src/routes/adminRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes');
const jobRoutes = require('./src/routes/jobRoutes');
const resumeRoutes = require('./src/routes/resumeRoutes');
const aiRoutes = require('./src/routes/aiRoutes');
const advancedAiRoutes = require('./src/routes/advancedAiRoutes');
const notificationRoutes = require('./src/routes/notificationRoutes');
const categoryRoutes = require('./src/routes/CategoryRoutes');
const skillRoutes = require('./src/routes/SkillRoutes');
const locationRoutes = require('./src/routes/LocationRoutes');
const interviewRoutes = require('./src/routes/InterviewRoutes');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json()); // Parses incoming JSON requests
app.use(morgan('dev'));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per `window`
    message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/candidates', candidateRoutes);
app.use('/api/recruiters', recruiterRoutes);
app.use('/api/admins', adminRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/advanced-ai', advancedAiRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admins/categories', categoryRoutes);
app.use('/api/admins/skills', skillRoutes);
app.use('/api/admins/locations', locationRoutes);
app.use('/api/admins/interviews', interviewRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'API is running' });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
