/* eslint-env node */
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { swaggerUi, swaggerSpec } = require("./swagger");
const path = require("path");
const app = express();
require("./jobs/outreachCron");

// Import cron job
const { scheduleWeeklyEmails } = require("./jobs/weeklyEmailCron");

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://localhost:5000",
    "https://pets24x7.com",
    "https://www.pets24x7.com"
  ],
  methods: "GET,POST,PUT,DELETE,OPTIONS",
  allowedHeaders: ["Content-Type", "Authorization", "Accept", "vendor_id", "id", "email", "adminid", "user_id"],
  credentials: true,
  optionsSuccessStatus: 200 // For legacy browsers
};

// CORS first - with logging for debugging
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - Origin: ${req.headers.origin || 'none'}`);
  next();
});

app.use(cors(corsOptions));

// Allow preflight for all routes
app.options("*", cors(corsOptions));

// Middleware
app.use(express.json({ limit: "80mb" }));
app.use(express.urlencoded({ limit: "80mb", extended: true }));

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Existing Services
const userService = require("./service/UserService.js");
const authService = require("./service/auth.js");
const servicesService = require("./service/servicesService.js");
const cityService = require("./service/cityService.js");
const regionService = require("./service/regionService.js");
const categoriesService = require("./service/categoriesService.js");
const venueService = require("./service/venueService.js");
const bookingService = require("./service/bookingService.js");
const vendorService = require("./service/vendorService.js");
const dashboardService = require("./service/dashboardService.js");
const googleAuth = require("./service/googleAuth.js");
const claimService = require("./service/claimService.js");
const footerService = require("./service/footerService.js");
const sitemapService = require("./service/sitemapXml");
const paymentService = require("./service/paymentService.js");
const invoiceRoutes = require("./service/invoice");
const leadRoutes = require("./service/leads");
const analyticsRoutes = require('./service/analytics');
const adminRoutes = require('./service/admin');
const outreachRoutes = require("./service/outreach");
const bookmarkRoutes = require("./service/bookmark");

// Routes
app.use("/api/user", userService);
app.use("/api/auth", authService);
app.use("/api/service", servicesService);
app.use("/api/city", cityService);
app.use("/api/region", regionService);
app.use("/api/categories", categoriesService);
app.use("/api/venue", venueService);
app.use("/api/booking", bookingService);
app.use("/api/vendor", vendorService);
app.use("/api/dashboard", dashboardService);
app.use("/api/claim", claimService);
app.use("/api/footer", footerService);
app.use("", googleAuth);
app.use("/api", sitemapService);
app.use("/api/invoice", invoiceRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/admin-email", adminRoutes);
app.use("/api/outreach", outreachRoutes);
app.use('/api/bookmarks', bookmarkRoutes);

// robots.txt
app.get("/robots.txt", (req, res) => {
  res.sendFile(path.join(__dirname, "robots.txt"));
});

// NEW: Payment Routes
app.use("/api/payment", paymentService);

// Swagger docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Global error handling middleware - MUST be after all routes
app.use((err, req, res, next) => {
  console.error('Error occurred:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// Handle 404 routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Process-level error handlers to prevent crashes
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  // Don't exit - keep the server running
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  // Don't exit - keep the server running
});

// Start the server
const PORT = process.env.SERVER_PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Health check available at http://localhost:${PORT}/health`);

  // Start cron job after server is up
  scheduleWeeklyEmails();
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});
