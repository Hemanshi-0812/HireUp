const nodemailer = require('nodemailer');

const sendCredentialsEmail = async (email, password, companyName) => {
    // If SMTP credentials aren't fully configured, just log it as a fallback
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        console.log('\n=============================================');
        console.log(`[Mock Email] To: ${email}`);
        console.log(`Subject: Your HireUp Recruiter Account is Approved!`);
        console.log(`Company: ${companyName}`);
        console.log(`Temporary Password: ${password}`);
        console.log('=============================================\n');
        return;
    }

    try {
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: process.env.SMTP_PORT || 587,
            secure: false, // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const mailOptions = {
            from: `"HireUp Admin" <${process.env.SMTP_USER}>`,
            to: email,
            subject: 'Your HireUp Recruiter Account is Approved!',
            html: `
                <h3>Welcome to HireUp, ${companyName}!</h3>
                <p>Your request for a recruiter account has been approved by the admin.</p>
                <p>Here are your temporary login credentials:</p>
                <ul>
                    <li><strong>Email:</strong> ${email}</li>
                    <li><strong>Temporary Password:</strong> ${password}</li>
                </ul>
                <p>Please log in at <a href="http://localhost:5173/recruiter/login">http://localhost:5173/recruiter/login</a> to access your dashboard.</p>
                <p><strong>Note:</strong> You will be required to change your password immediately upon first login.</p>
                <br />
                <p>Regards,<br/>The HireUp Team</p>
            `,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Credentials email sent: %s', info.messageId);
    } catch (error) {
        console.error('Error sending credentials email:', error);
        // Fallback to logging if email fails
        console.log(`[Mock Email Fallback] ${email} / ${password}`);
    }
};

module.exports = sendCredentialsEmail;
