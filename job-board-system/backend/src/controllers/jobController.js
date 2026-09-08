const Job = require("../models/Job");

// Create Job
const createJob = async (req, res) => {
  try {
    const {
      title,
      companyName,
      description,
      location,
      jobType,
      salary,
      skills,
      experience,
      deadline,
    } = req.body;

    if (!title || !companyName || !description || !location || !jobType) {
      return res.status(400).json({
        message:
          "Title, company name, description, location and job type are required",
      });
    }

    const job = await Job.create({
      employer: req.user.id,
      title,
      companyName,
      description,
      location,
      jobType,
      salary,
      skills,
      experience,
      deadline,
    });

    res.status(201).json({
      message: "Job posted successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to post job",
      error: error.message,
    });
  }
};
const getJobs = async (req, res) => {
  try {
    const { search, location, jobType, skills } = req.query;

    const filter = {
      status: "open",
    };

    // Search by job title or company name
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { companyName: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by location
    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    // Filter by job type
    if (jobType) {
      filter.jobType = jobType;
    }

    // Filter by skill
    if (skills) {
      filter.skills = {
        $in: skills.split(",").map((skill) => skill.trim()),
      };
    }

    const jobs = await Job.find(filter)
      .populate("employer", "name email companyName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Jobs fetched successfully",
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch jobs",
      error: error.message,
    });
  }
};
// Get single job
const getJobById = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      status: "open",
    }).populate("employer", "name email companyName");

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.status(200).json({
      message: "Job fetched successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch job",
      error: error.message,
    });
  }
};
// Get employer's own jobs
const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      employer: req.user.id,
    })
      .populate("employer", "name email companyName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Your jobs fetched successfully",
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch your jobs",
      error: error.message,
    });
  }
};
// Close a job
const closeJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    if (job.employer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only close your own jobs",
      });
    }

    if (job.status === "closed") {
      return res.status(400).json({
        message: "Job is already closed",
      });
    }

    job.status = "closed";
    await job.save();

    res.status(200).json({
      message: "Job closed successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to close job",
      error: error.message,
    });
  }
};
// Delete a job
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    if (job.employer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only delete your own jobs",
      });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Job deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete job",
      error: error.message,
    });
  }
};
module.exports = {
  createJob,
  getJobs,
  getJobById,
  getMyJobs,
  closeJob,
  deleteJob,
};
