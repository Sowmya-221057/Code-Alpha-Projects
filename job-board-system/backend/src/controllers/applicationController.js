const Application = require("../models/Application");
const Job = require("../models/Job");
const Resume = require("../models/Resume");
const Notification = require("../models/Notification");
// Apply for a Job
const applyForJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;

    if (!jobId) {
      return res.status(400).json({
        message: "Job ID is required",
      });
    }

    // Check if job exists and is open
    const job = await Job.findOne({
      _id: jobId,
      status: "open",
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found or no longer open",
      });
    }

    // Check if candidate has uploaded a resume
    const resume = await Resume.findOne({
      candidate: req.user.id,
    });

    if (!resume) {
      return res.status(400).json({
        message: "Please upload a resume before applying",
      });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      candidate: req.user.id,
      job: jobId,
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this job",
      });
    }

    const application = await Application.create({
      candidate: req.user.id,
      job: jobId,
      resume: resume._id,
      coverLetter,
    });
    await Notification.create({
      user: job.employer,
      message: `New application received for ${job.title}`,
      application: application._id,
    });
    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: "Application failed",
      error: error.message,
    });
  }
};
// Get applications for employer's jobs
const getEmployerApplications = async (req, res) => {
  try {
    const jobs = await Job.find({
      employer: req.user.id,
    }).select("_id");

    const jobIds = jobs.map((job) => job._id);

    const applications = await Application.find({
      job: { $in: jobIds },
    })
      .populate("candidate", "name email")
      .populate("job", "title companyName")
      .populate("resume", "fileName filePath")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Applications fetched successfully",
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch applications",
      error: error.message,
    });
  }
};
// Update application status
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Applied",
      "Shortlisted",
      "Interview",
      "Selected",
      "Rejected",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid application status",
      });
    }

    const application = await Application.findById(req.params.id).populate(
      "job",
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    // Make sure this employer owns the job
    if (application.job.employer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only update applications for your own jobs",
      });
    }

    application.status = status;
    await application.save();
    await Notification.create({
      user: application.candidate,
      message: `Your application for ${application.job.title} is now ${status}`,
      application: application._id,
    });
    res.status(200).json({
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update application status",
      error: error.message,
    });
  }
};
// Get candidate's applications
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      candidate: req.user.id,
    })
      .populate("job", "title companyName location jobType")
      .populate("resume", "fileName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Applications fetched successfully",
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch applications",
      error: error.message,
    });
  }
};
module.exports = {
  applyForJob,
  getEmployerApplications,
  updateApplicationStatus,
  getMyApplications,
};
