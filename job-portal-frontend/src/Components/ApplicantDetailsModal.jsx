// ApplicantDetailsModal.jsx
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Divider,
  CircularProgress,
} from "@mui/material";

export default function ApplicantDetailsModal({ open, onClose, applicantId }) {
  const [applicant, setApplicant] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open && applicantId) {
      setLoading(true);
      fetch(`http://localhost:5000/api/admin/applicants/${applicantId}`)
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch applicant details");
          return res.json();
        })
        .then((data) => setApplicant(data))
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [open, applicantId]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Applicant Details</DialogTitle>
      <DialogContent dividers>
        {loading ? (
          <Box sx={{ textAlign: "center", my: 3 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : applicant ? (
          <>
            {/* Personal Info */}
            <Typography variant="h6">Personal Information</Typography>
            <Box sx={{ mb: 2 }}>
              <Typography>
                <strong>Name:</strong> {applicant.first_name} {applicant.last_name}
              </Typography>
              <Typography>
                <strong>Email:</strong> {applicant.email}
              </Typography>
              <Typography>
                <strong>Phone:</strong> {applicant.phone || "N/A"}
              </Typography>
              <Typography>
                <strong>Address:</strong> {applicant.address || "N/A"}
              </Typography>
              <Typography>
                <strong>Gender:</strong> {applicant.gender || "N/A"}
              </Typography>
              <Typography>
                <strong>LinkedIn:</strong>{" "}
                {applicant.linkedin_url ? (
                  <a
                    href={applicant.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {applicant.linkedin_url}
                  </a>
                ) : (
                  "N/A"
                )}
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Education Section */}
            <Typography variant="h6">Education</Typography>
            {applicant.educations && applicant.educations.length > 0 ? (
              applicant.educations.map((edu, i) => (
                <Box key={i} sx={{ mb: 1, pl: 1 }}>
                  <Typography>
                    <strong>Degree:</strong> {edu.degree || "N/A"}
                  </Typography>
                  <Typography>
                    <strong>Major:</strong> {edu.major || "N/A"}
                  </Typography>
                  <Typography>
                    <strong>Institute:</strong> {edu.institute || "N/A"}
                  </Typography>
                  <Typography>
                    <strong>Country:</strong> {edu.country || "N/A"}
                  </Typography>
                  <Typography>
                    <strong>Year:</strong> {edu.year || "N/A"}
                  </Typography>
                  {i < applicant.educations.length - 1 && <Divider sx={{ my: 1 }} />}
                </Box>
              ))
            ) : (
              <Typography>No education records.</Typography>
            )}

            <Divider sx={{ my: 2 }} />

            {/* Resume */}
            <Typography variant="h6">Resume</Typography>
            {applicant.resume_url ? (
              <a
                href={applicant.resume_url}
                download={`${applicant.first_name}_${applicant.last_name}_resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Resume
              </a>
            ) : (
              <Typography>No resume uploaded.</Typography>
            )}
          </>
        ) : (
          <Typography>No applicant selected.</Typography>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="secondary">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
