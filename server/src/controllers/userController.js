import User from "../models/User.js";

export const getDashboard = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
      .select("-password")
      .populate("purchasedCourses");

    res.json({
      user,
      purchasedCourses: user.purchasedCourses,
    });
  } catch (error) {
    next(error);
  }
};

