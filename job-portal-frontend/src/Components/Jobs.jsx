import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  CardActions,
  Box,
  CircularProgress,
  TextField,
  MenuItem,
} from "@mui/material";
import jobImage from "../assets/1.jpg";

//   Import ApplyJobModal
import ApplyJobModal from "../Components/ApplyJobModal";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);

  // pagination state
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // filters state (job_name, description, type)
  const [filters, setFilters] = useState({
    job_name: "",
    description: "",
    job_type: "",
  });

  // Example: Simulate user authentication
  const [loggedInUser] = useState({ id: 1, name: "John Doe" });

  // debounce timer reference
  const debounceTimer = useRef(null);

  const fetchJobs = async (currentPage = 1, customFilters = filters) => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: currentPage,
        limit: 5,
        ...(customFilters.job_name && { job_name: customFilters.job_name }),
        ...(customFilters.description && { description: customFilters.description }),
        ...(customFilters.job_type && { job_type: customFilters.job_type }),
      }).toString();

      const res = await fetch(`http://localhost:5000/api/jobs?${queryParams}`);
      if (!res.ok) throw new Error("Failed to fetch jobs");
      const data = await res.json();

      setJobs(Array.isArray(data.data) ? data.data : []);
      setTotalPages(data.pagination?.totalPages || 1);
      setPage(currentPage);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(1);
  }, []);

  //   Handle Apply click
  const handleApplyClick = (jobId) => {
    if (!loggedInUser) {
      alert("Please login to apply for jobs.");
      return;
    }
    setSelectedJobId(jobId);
    setApplyModalOpen(true);
  };

  //   Callback after applying
  const handleJobApplied = () => {
    alert("Application submitted successfully!");
  };

  // handle search/filter input (debounced)
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const updatedFilters = { ...filters, [name]: value };
    setFilters(updatedFilters);

    // clear old timer if user keeps typing
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // set new timer (wait 500ms after user stops typing)
    debounceTimer.current = setTimeout(() => {
      fetchJobs(1, updatedFilters);
    }, 1000);
  };

  // reset filters
  const handleResetFilters = () => {
    const reset = { job_name: "", description: "", job_type: "" };
    setFilters(reset);
    fetchJobs(1, reset);
  };

  return (
    <div className="min-h-screen w-full bg-white text-gray-800">
      {/* Hero Section */}
      <div
        className="h-[50vh] w-full bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${jobImage})` }}
      >
        <div className="bg-black/50 p-6 rounded-lg text-center text-white">
          <h1 className="text-4xl font-bold mb-2">Explore Opportunities</h1>
          <p className="text-lg">Find jobs that match your passion and skills</p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <Box className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Search by Name */}
          <TextField
            label="Search by Job Name"
            variant="outlined"
            name="job_name"
            value={filters.job_name}
            onChange={handleFilterChange}
            fullWidth
          />

          {/* Search by Description */}
          <TextField
            label="Search by Description"
            variant="outlined"
            name="description"
            value={filters.description}
            onChange={handleFilterChange}
            fullWidth
          />

          {/* Filter by Job Type */}
          <TextField
            select
            label="Job Type"
            variant="outlined"
            name="job_type"
            value={filters.job_type}
            onChange={handleFilterChange}
            fullWidth
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Full-time">Full-time</MenuItem>
            <MenuItem value="Part-time">Part-time</MenuItem>
            <MenuItem value="Internship">Internship</MenuItem>
            <MenuItem value="Remote">Remote</MenuItem>
          </TextField>
        </Box>

        <Box className="flex gap-4 mb-6">
          <Button variant="outlined" color="secondary" onClick={handleResetFilters}>
            Reset
          </Button>
        </Box>
      </div>

      {/* Jobs Grid Section */}
      <div className="max-w-5xl mx-auto px-4 py-8">

        {loading ? (
          <Box className="flex justify-center items-center py-16">
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={6}>
            {jobs.map((job, index) => (
              <Grid item xs={12} key={job.id}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    className="rounded-2xl shadow-xl bg-gradient-to-r from-blue-50 to-white border border-blue-100"
                    elevation={0}
                  >
                    <CardContent className="px-6 py-8">
                      <Typography variant="h4" className="font-semibold mb-2">
                        {job.job_name}
                      </Typography>
                      <Typography
                        variant="body1"
                        color="text.secondary"
                        paragraph
                      >
                        {job.description}
                      </Typography>
                      <Typography variant="subtitle2" color="primary">
                        Type: {job.job_type}
                      </Typography>
                    </CardContent>
                    <CardActions className="px-6 pb-6 flex gap-4">
                      <motion.div whileHover={{ scale: 1.05 }}>
                        <Button
                          variant="outlined"
                          color="primary"
                          size="large"
                          onClick={() =>
                            alert(`Viewing details for ${job.job_name}`)
                          }
                          sx={{ borderRadius: "8px", textTransform: "none" }}
                        >
                          View Details
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }}>
                        <Button
                          variant="contained"
                          color="primary"
                          size="large"
                          onClick={() => handleApplyClick(job.id)}
                          sx={{
                            borderRadius: "8px",
                            textTransform: "none",
                            backgroundColor: "#1976d2",
                            "&:hover": { backgroundColor: "#1565c0" },
                          }}
                        >
                          Apply
                        </Button>
                      </motion.div>
                    </CardActions>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        )}
      </div>

        <Box className=" justify-center flex ">

          {/* Pagination Controls */}
          <Box className="flex gap-2 items-center">
            <Button
              variant="outlined"
              disabled={page === 1}
              onClick={() => fetchJobs(page - 1, filters)}
            >
              Prev
            </Button>
            <Typography variant="body1">
              Page {page} of {totalPages}
            </Typography>
            <Button
              variant="outlined"
              disabled={page === totalPages}
              onClick={() => fetchJobs(page + 1, filters)}
            >
              Next
            </Button>
          </Box>
        </Box>
      {/*   Apply Job Modal */}
      {selectedJobId && (
        <ApplyJobModal
          open={applyModalOpen}
          onClose={() => setApplyModalOpen(false)}
          jobId={selectedJobId}
          onApplied={handleJobApplied}
        />
      )}
    </div>
  );
};

export default Jobs;
