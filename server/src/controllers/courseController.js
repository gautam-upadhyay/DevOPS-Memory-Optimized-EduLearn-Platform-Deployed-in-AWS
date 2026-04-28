import Course from "../models/Course.js";
import User from "../models/User.js";

const escapeRegex = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const getCourses = async (req, res, next) => {
  try {
    const { search, category } = req.query;
    const query = {};

    if (search) {
      const expression = new RegExp(escapeRegex(search), "i");
      query.$or = [
        { title: expression },
        { category: expression },
        { instructor: expression },
      ];
    }

    if (category) {
      query.category = new RegExp(`^${escapeRegex(category)}$`, "i");
    }

    const courses = await Course.find(query).sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    next(error);
  }
};

export const getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    res.json(course);
  } catch (error) {
    next(error);
  }
};

export const createCourse = async (req, res, next) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    next(error);
  }
};

export const updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    res.json(course);
  } catch (error) {
    next(error);
  }
};

export const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    await User.updateMany(
      { purchasedCourses: course._id },
      { $pull: { purchasedCourses: course._id } },
    );

    res.json({ message: "Course deleted" });
  } catch (error) {
    next(error);
  }
};

export const buyCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    const user = await User.findById(req.user._id);
    const alreadyPurchased = user.purchasedCourses.some(
      (courseId) => courseId.toString() === course._id.toString(),
    );

    if (!alreadyPurchased) {
      user.purchasedCourses.push(course._id);
      await user.save();
    }

    res.json({
      message: alreadyPurchased ? "Course already enrolled" : "Course enrolled",
      course,
    });
  } catch (error) {
    next(error);
  }
};
