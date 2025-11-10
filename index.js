const express = require("express");
const app = express();
const menuRoutes = require("./routes/menu");
const logger = require("./middleware/logger");

// Middleware
app.use(express.json());  // parse JSON bodies
app.use(logger);          // log every request

// Routes
app.use("/api/menu", menuRoutes);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});