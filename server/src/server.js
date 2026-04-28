import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { seedDatabase } from "./seed.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // JWT_SECRET is still validated — the API cannot work without it.
    if (!process.env.JWT_SECRET) {
      throw new Error(
        "Update server/.env with a real JWT_SECRET before starting the API.",
      );
    }

    await connectDB();
    await seedDatabase();

    app.listen(PORT, () => {
      console.log(`EduLearn API running on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/api/health\n`);
    });
  } catch (error) {
    console.error(`Server startup failed: ${error.message}`);
    process.exit(1);
  }
};

startServer();
