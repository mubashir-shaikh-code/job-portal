// JobDetailsModal.jsx
import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Divider,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import ApplicantDetailsModal from "./ApplicantDetailsModal";
import axios from "axios";

export default function JobDetailsModal({ open, onClose, selectedJob }) {
  const jobDetails = selectedJob;
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  // ✅ Function to download resume
  const handleDownloadResume = async (applicantId, firstName, lastName) => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/admin/applicants/${applicantId}/resume`,
        { responseType: "blob" }
      );

      // Create a temporary URL for the file
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `${firstName}_${lastName}_resume.pdf`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("❌ Error downloading resume:", error);
      alert("Failed to download resume. Please try again.");
    }
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogTitle>Job Details</DialogTitle>
        <DialogContent dividers>
          {jobDetails ? (
            <>
              {/* Job Info */}
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1">
                  <strong>ID:</strong> {jobDetails.id}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Job Name:</strong> {jobDetails.job_name}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Description:</strong> {jobDetails.description}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Job Type:</strong> {jobDetails.job_type}
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Applicants */}
              <Typography variant="h6" gutterBottom>
                Applicants
              </Typography>
              {jobDetails.applicants?.length > 0 ? (
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>ID</TableCell>
                      <TableCell>Name</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Resume</TableCell>
                      <TableCell>Applied At</TableCell>
                      <TableCell>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {jobDetails.applicants.map((app) => (
                      <TableRow key={app.id}>
                        <TableCell>{app.id}</TableCell>
                        <TableCell>
                          {app.first_name} {app.last_name}
                        </TableCell>
                        <TableCell>{app.email}</TableCell>
                        <TableCell>
                          {app.resume_url ? (
                            <Button
                              variant="contained"
                              size="small"
                              onClick={() =>
                                handleDownloadResume(
                                  app.id,
                                  app.first_name,
                                  app.last_name
                                )
                              }
                            >
                              Download Resume
                            </Button>
                          ) : (
                            "No Resume"
                          )}
                        </TableCell>
                        <TableCell>
                          {new Date(app.applied_at).toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={() => setSelectedApplicant(app.id)}
                          >
                            View More
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <Typography>No applicants found for this job.</Typography>
              )}
            </>
          ) : (
            <Typography>No job selected.</Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} color="secondary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* View More Modal */}
      {selectedApplicant && (
        <ApplicantDetailsModal
          open={!!selectedApplicant}
          onClose={() => setSelectedApplicant(null)}
          applicantId={selectedApplicant}
        />
      )}
    </>
  );
}
