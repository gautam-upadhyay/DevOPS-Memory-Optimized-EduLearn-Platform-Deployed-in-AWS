import bcrypt from "bcryptjs";
import Course from "./models/Course.js";
import User from "./models/User.js";

const demoCourses = [
  {
    title: "AWS Cloud Practitioner Essentials",
    description:
      "Master the fundamentals of AWS cloud computing. This course covers core AWS services, security, architecture, pricing, and support. Perfect for anyone beginning their cloud journey or preparing for the AWS Certified Cloud Practitioner exam.",
    category: "Cloud Computing",
    instructor: "Dr. Sarah Chen",
    price: 49,
    level: "Beginner",
    duration: "12 hours",
    imageUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Docker & Kubernetes for DevOps Engineers",
    description:
      "Learn container orchestration from scratch. Build, ship, and run applications using Docker containers and manage them at scale with Kubernetes. Includes hands-on labs with real-world microservices deployment scenarios.",
    category: "DevOps",
    instructor: "James Rodriguez",
    price: 79,
    level: "Intermediate",
    duration: "18 hours",
    imageUrl:
      "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Full-Stack React & Node.js Masterclass",
    description:
      "Build production-ready web applications with React, Node.js, Express, and MongoDB. Covers authentication, REST APIs, state management, deployment, and testing. Go from zero to deploying your own SaaS product.",
    category: "Web Development",
    instructor: "Priya Sharma",
    price: 89,
    level: "Intermediate",
    duration: "24 hours",
    imageUrl:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Python for Data Science & Machine Learning",
    description:
      "Dive into data science with Python. Learn NumPy, Pandas, Matplotlib, Scikit-Learn, and TensorFlow. Build real machine learning models for classification, regression, and clustering with hands-on projects.",
    category: "Data Science",
    instructor: "Dr. Michael Liu",
    price: 99,
    level: "Beginner",
    duration: "30 hours",
    imageUrl:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "CI/CD Pipelines with Jenkins & GitHub Actions",
    description:
      "Automate your software delivery pipeline. Learn to set up continuous integration and continuous deployment using Jenkins, GitHub Actions, and AWS CodePipeline. Includes infrastructure as code with Terraform.",
    category: "DevOps",
    instructor: "Alex Thompson",
    price: 69,
    level: "Advanced",
    duration: "15 hours",
    imageUrl:
      "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "UI/UX Design Fundamentals with Figma",
    description:
      "Learn modern UI/UX design principles and master Figma. Create wireframes, prototypes, and design systems. Understand user research, accessibility, and responsive design to build user-centered digital products.",
    category: "Design",
    instructor: "Emily Park",
    price: 59,
    level: "Beginner",
    duration: "16 hours",
    imageUrl:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
  },
];

export const seedDatabase = async () => {
  const courseCount = await Course.countDocuments();
  if (courseCount > 0) {
    console.log(
      `Database already has ${courseCount} course(s) — skipping seed.`,
    );
    return;
  }

  console.log("Seeding database with demo data...");

  // Create demo admin user
  const adminExists = await User.findOne({ email: "admin@edulearn.com" });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash("admin123", 12);
    await User.create({
      name: "Admin User",
      email: "admin@edulearn.com",
      password: hashedPassword,
      role: "admin",
    });
    console.log(
      '  ✓ Admin user created (email: admin@edulearn.com, password: admin123)',
    );
  }

  // Create demo student user
  const studentExists = await User.findOne({ email: "student@edulearn.com" });
  if (!studentExists) {
    const hashedPassword = await bcrypt.hash("student123", 12);
    await User.create({
      name: "Demo Student",
      email: "student@edulearn.com",
      password: hashedPassword,
      role: "user",
    });
    console.log(
      '  ✓ Student user created (email: student@edulearn.com, password: student123)',
    );
  }

  // Create demo courses
  await Course.insertMany(demoCourses);
  console.log(`  ✓ ${demoCourses.length} demo courses created`);

  console.log("Seed complete!\n");
};
