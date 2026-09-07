import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../services/api";

function VerifyEmail() {
  const [searchParams] = useSearchParams();

  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("");
  const verificationStarted = useRef(false);
  useEffect(() => {
    let alreadyVerified = false;

    const verifyEmail = async () => {
      if (alreadyVerified) return;

      const token = searchParams.get("token");

      if (!token) {
        setStatus("error");
        setMessage("Verification token is missing.");
        return;
      }

      alreadyVerified = true;

      try {
        const response = await api.get(`/auth/verify-email?token=${token}`);

        setStatus("success");
        setMessage(response.data.message);
      } catch (error) {
        setStatus("error");
        setMessage(
          error.response?.data?.message || "Email verification failed.",
        );
      }
    };

    verifyEmail();
  }, [searchParams]);
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center p-5">
              {status === "verifying" && (
                <>
                  <h2 className="mb-3">Verifying Email...</h2>
                  <p className="text-secondary">
                    Please wait while we verify your email address.
                  </p>
                </>
              )}

              {status === "success" && (
                <>
                  <div className="display-5 mb-3">✓</div>

                  <h2 className="mb-3">Email Verified!</h2>

                  <p className="text-secondary">{message}</p>

                  <Link to="/login" className="btn btn-dark mt-3">
                    Go to Login
                  </Link>
                </>
              )}

              {status === "error" && (
                <>
                  <div className="display-5 mb-3">!</div>

                  <h2 className="mb-3">Verification Failed</h2>

                  <p className="text-danger">{message}</p>

                  <Link to="/login" className="btn btn-dark mt-3">
                    Go to Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VerifyEmail;
