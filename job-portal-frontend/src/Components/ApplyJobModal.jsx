import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  CircularProgress,
  MenuItem,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

export default function ApplyJobModal({ open, onClose, jobId, onApplied }) {
  //   Personal Info
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [linkedin, setLinkedin] = useState("");

  //   Education (multiple entries)
  const [educations, setEducations] = useState([]);
  const [degree, setDegree] = useState("");
  const [country, setCountry] = useState("");
  const [major, setMajor] = useState("");
  const [year, setYear] = useState("");
  const [institute, setInstitute] = useState("");

  //   Resume
  const [resumeFile, setResumeFile] = useState(null);

  // States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Convert file to Base64
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  //   Add Education Handler
  const handleAddEducation = () => {
    if (!degree || !major || !country || !year || !institute) {
      setError("Please fill all education fields before adding.");
      return;
    }
    setEducations([
      ...educations,
      { degree, major, country, year, institute },
    ]);

    // Reset education fields
    setDegree("");
    setMajor("");
    setCountry("");
    setYear("");
    setInstitute("");
    setError("");
  };

  //   Apply Handler
  const handleApply = async () => {
    if (!firstName || !lastName || !email || !resumeFile) {
      setError("Please fill required fields (First name, Last name, Email, Resume).");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const resumeBase64 = await toBase64(resumeFile);

      const payload = {
        job_id: jobId,
        first_name: firstName,
        last_name: lastName,
        email,
        address,
        phone,
        gender,
        linkedin_url: linkedin,
        resume_base64: resumeBase64,
        educations, //   send full array of educations
      };

      console.log("📤 Sending Application Data:", payload);

      const res = await fetch(`http://localhost:5000/api/jobs/${jobId}/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to apply");

      const data = await res.json();
      onApplied(data);
      onClose();

      // Reset form
      setFirstName("");
      setLastName("");
      setEmail("");
      setAddress("");
      setPhone("");
      setGender("");
      setLinkedin("");
      setEducations([]);
      setResumeFile(null);
    } catch (err) {
      console.error(err);
      setError("Failed to submit application");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Apply for Job</DialogTitle>
      <DialogContent dividers>
        {error && <Typography color="error">{error}</Typography>}

        {/*   Personal Info */}
        <Typography variant="h6" sx={{ mt: 2 }}>
          Personal Information
        </Typography>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={6}>
            <TextField
              label="First Name"
              fullWidth
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Last Name"
              fullWidth
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Email"
              type="email"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Phone"
              fullWidth
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Address"
              fullWidth
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              select
              label="Gender"
              fullWidth
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="LinkedIn URL"
              fullWidth
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
            />
          </Grid>
        </Grid>

        {/*   Education Section */}
        <Typography variant="h6" sx={{ mt: 3 }}>
          Education
        </Typography>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={6}>
            <TextField
              label="Degree (BS, BE, etc.)"
              fullWidth
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Major (CS, SE, etc.)"
              fullWidth
              value={major}
              onChange={(e) => setMajor(e.target.value)}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Country"
              fullWidth
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Year"
              type="number"
              fullWidth
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Institute Name"
              fullWidth
              value={institute}
              onChange={(e) => setInstitute(e.target.value)}
            />
          </Grid>
        </Grid>

        <Button onClick={handleAddEducation} variant="outlined" sx={{ mt: 2 }}>
          + Add Education
        </Button>

        {/*   Display Added Educations */}
        {educations.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1">Added Education(s):</Typography>
            {educations.map((edu, index) => (
              <Card key={index} variant="outlined" sx={{ mt: 1 }}>
                <CardContent>
                  <Typography>
                    <strong>{edu.degree}</strong> in {edu.major} —{" "}
                    {edu.institute}, {edu.country} ({edu.year})
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}

        {/*   Resume Upload */}
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6">Upload Resume</Typography>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setResumeFile(e.target.files[0])}
          />
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="secondary">
          Cancel
        </Button>
        <Button
          onClick={handleApply}
          variant="contained"
          color="primary"
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : "Apply"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
