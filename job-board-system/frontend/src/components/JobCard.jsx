import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="job-card">
      <div className="job-card-header">
        <div>
          <h2>{job.title}</h2>
          <p className="job-company">{job.companyName}</p>
        </div>

        <span className="job-type">{job.jobType}</span>
      </div>

      <div className="job-info">
        <span>📍 {job.location}</span>

        {job.salary && <span>💰 {job.salary}</span>}

        {job.experience && <span>💼 {job.experience}</span>}
      </div>

      <p className="job-description">
        {job.description.length > 150
          ? `${job.description.substring(0, 150)}...`
          : job.description}
      </p>

      <div className="job-skills">
        {job.skills?.map((skill, index) => (
          <span key={index}>{skill}</span>
        ))}
      </div>

      <div className="job-card-footer">
        <span>Posted {new Date(job.createdAt).toLocaleDateString()}</span>

        <Link to={`/jobs/${job._id}`} className="btn btn-primary">
          View Job
        </Link>
      </div>
    </div>
  );
}

export default JobCard;
