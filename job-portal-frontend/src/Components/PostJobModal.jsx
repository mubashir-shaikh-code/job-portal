// PostJobModal.jsx
import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormLabel,
  FormControl,
  CircularProgress,
  Box,
  Typography,
} from "@mui/material";

export default function PostJobModal({ open, onClose, onJobPosted }) {
  const [jobName, setJobName] = useState("");
  const [description, setDescription] = useState("");
  const [jobType, setJobType] = useState("Full-Time");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePostJob = async () => {
    if (!jobName || !description) {
      setError("Please fill all fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/admin/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job_name: jobName, description, job_type: jobType }),
      });

      if (!res.ok) throw new Error("Failed to post job");

      const data = await res.json();
      onJobPosted(data); // Notify parent to update jobs list
      onClose();
      setJobName("");
      setDescription("");
      setJobType("Full-Time");
    } catch (err) {
      console.error(err);
      setError("Failed to post job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Post a New Job</DialogTitle>
      <DialogContent dividers>
        {error && <Typography color="error">{error}</Typography>}
        <TextField
          label="Job Name"
          fullWidth
          margin="normal"
          value={jobName}
          onChange={(e) => setJobName(e.target.value)}
        />
        <TextField
          label="Description"
          fullWidth
          margin="normal"
          multiline
          minRows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <FormControl component="fieldset" sx={{ mt: 2 }}>
          <FormLabel component="legend">Job Type</FormLabel>
          <RadioGroup
            row
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
          >
            <FormControlLabel value="Full-Time" control={<Radio />} label="Full-Time" />
            <FormControlLabel value="Part-Time" control={<Radio />} label="Part-Time" />
            <FormControlLabel value="Internship" control={<Radio />} label="Internship" />
          </RadioGroup>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary">Cancel</Button>
        <Button
          onClick={handlePostJob}
          variant="contained"
          color="primary"
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : "Post Job"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
