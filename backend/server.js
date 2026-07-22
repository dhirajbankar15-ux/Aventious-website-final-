const express = require('express');
const cors = require('cors');
const path = require('path');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// Email transporter configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.get('/api/ai-capabilities', (req, res) => {
  res.json({
    capabilities: [
      {
        id: 1,
        title: "Conversational AI Bots",
        description: "NLP-powered agents that handle customer queries, lead qualification, and support tickets with human-like precision.",
        icon: "MessageSquare"
      },
      {
        id: 2,
        title: "Intelligent Automation",
        description: "AI that learns your workflows and takes autonomous action — scheduling, data entry, approvals, and escalation.",
        icon: "Brain"
      },
      {
        id: 3,
        title: "Document Intelligence",
        description: "Extract, classify, and process documents at scale. Contracts, invoices, reports — handled in seconds.",
        icon: "Database"
      },
      {
        id: 4,
        title: "Predictive Analytics",
        description: "Forecast demand, churn risk, and revenue trends using models trained on your proprietary data.",
        icon: "TrendingUp"
      },
      {
        id: 5,
        title: "Agentic Workflows",
        description: "Multi-agent systems that collaborate, hand off tasks, and self-correct — running entire business processes autonomously.",
        icon: "Cpu"
      },
      {
        id: 6,
        title: "Voice AI Agents",
        description: "Deploy voice-enabled AI for call centers, IVR replacement, and real-time speech analytics.",
        icon: "Bot"
      }
    ]
  });
});

// Admin API Routes
app.get('/api/admin/contacts', (req, res) => {
  res.json({
    contacts: [
      { id: 1, name: 'John Smith', email: 'john@company.com', company: 'Tech Corp', service: 'AI Agents', date: '2026-01-15', status: 'New' },
      { id: 2, name: 'Sarah Johnson', email: 'sarah@startup.io', company: 'StartupIO', service: 'Process Automation', date: '2026-01-14', status: 'Contacted' },
      { id: 3, name: 'Michael Chen', email: 'mchen@enterprise.com', company: 'Enterprise Ltd', service: 'AI Consulting', date: '2026-01-13', status: 'Qualified' }
    ]
  });
});

app.get('/api/admin/stats', (req, res) => {
  res.json({
    totalUsers: 1247,
    activeUsers: 892,
    totalMessages: 15678,
    conversionRate: 23.5,
    revenue: 48750,
    supportTickets: 34
  });
});

app.get('/api/admin/users', (req, res) => {
  res.json({
    users: [
      { id: 1, name: 'Admin User', email: 'admin@aventious.com', role: 'Admin', status: 'Active', lastLogin: '2026-01-15 10:30' },
      { id: 2, name: 'Support Agent', email: 'support@aventious.com', role: 'Support', status: 'Active', lastLogin: '2026-01-15 09:15' }
    ]
  });
});

app.post('/api/admin/contact', async (req, res) => {
  const { firstName, lastName, email, company, service, message } = req.body;
  const fullName = `${firstName} ${lastName}`;
  
  console.log('New contact submission:', { fullName, email, company, service, message });

  try {
    // Send email to hr@aventious.com
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'hr@aventious.com',
      subject: `New Contact Form Submission from ${fullName}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || 'Not provided'}</p>
        <p><strong>Service of Interest:</strong> ${service || 'Not specified'}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully to hr@aventious.com');
    res.json({ success: true, message: 'Contact form submitted successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, message: 'Failed to send email' });
  }
});

// Serve frontend for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
