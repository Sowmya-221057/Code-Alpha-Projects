const Resume = require("../models/Resume");

// Upload Resume
const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a resume",
      });
    }

    const existingResume = await Resume.findOne({
      candidate: req.user.id,
    });

    if (existingResume) {
      existingResume.fileName = req.file.originalname;
      existingResume.filePath = req.file.path;
      existingResume.uploadedAt = new Date();

      await existingResume.save();

      return res.status(200).json({
        message: "Resume updated successfully",
        resume: existingResume,
      });
    }

    const resume = await Resume.create({
      candidate: req.user.id,
      fileName: req.file.originalname,
      filePath: req.file.path,
    });

    res.status(201).json({
      message: "Resume uploaded successfully",
      resume,
    });
  } catch (error) {
    res.status(500).json({
      message: "Resume upload failed",
      error: error.message,
    });
  }
};

module.exports = {
  uploadResume,
};
