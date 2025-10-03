// AdminPanel.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemText,
  AppBar,
  Toolbar,
  Grid,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
} from "@mui/material";
import { motion } from "framer-motion";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import DashboardIcon from "@mui/icons-material/Dashboard";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";

//   Import modals
import JobDetailsModal from "./JobDetailsModal";
import PostJobModal from "./PostJobModal";

const MotionPaper = motion(Paper);

export default function AdminPanel() {
  const [stats, setStats] = useState({ users: 0, applicants: 0, jobs: 0 });
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [activeTab, setActiveTab] = useState("dashboard");

  //   Job Details Modal state
  const [open, setOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  //   Post Job Modal state
  const [postJobOpen, setPostJobOpen] = useState(false);

  //   Fetch stats
  useEffect(() => {
    if (activeTab === "dashboard") {
      fetch("http://localhost:5000/api/admin/stats")
        .then((res) => res.json())
        .then((data) => setStats(data))
        .catch((err) => console.error("❌ Failed to fetch stats:", err));
    }
  }, [activeTab]);

  //   Fetch users
  useEffect(() => {
    if (activeTab === "users") {
      fetch("http://localhost:5000/api/admin/users")
        .then((res) => res.json())
        .then((data) => setUsers(data))
        .catch((err) => console.error("❌ Failed to fetch users:", err));
    }
  }, [activeTab]);

  //   Fetch jobs
  useEffect(() => {
    if (activeTab === "jobs") {
      fetch("http://localhost:5000/api/admin/jobs")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch jobs");
          return res.json();
        })
        .then((data) => setJobs(Array.isArray(data) ? data : []))
        .catch((err) => {
          console.error("❌ Failed to fetch jobs:", err);
          setJobs([]);
        });
    }
  }, [activeTab]);

  //   Handle Job Details Modal
  const handleViewJobDetails = (jobId) => {
    fetch(`http://localhost:5000/api/admin/jobs/${jobId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch job details");
        return res.json();
      })
      .then((data) => {
        setSelectedJob(data || null);
        setOpen(true);
      })
      .catch((err) => console.error("❌ Failed to fetch job details:", err));
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedJob(null);
  };

  //   Handle Post Job Modal: update jobs table & stats immediately
  const handleJobPosted = (newJob) => {
    setJobs((prev) => [...prev, newJob]);
    setStats((prev) => ({ ...prev, jobs: prev.jobs + 1 }));
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f4f6f8" }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: 240,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 240,
            boxSizing: "border-box",
            bgcolor: "#111827",
            color: "#fff",
          },
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap>
            Job Portal Admin
          </Typography>
        </Toolbar>
        <List>
          <ListItem
            button
            selected={activeTab === "dashboard"}
            onClick={() => setActiveTab("dashboard")}
            sx={{ cursor: "pointer" }}
          >
            <DashboardIcon sx={{ mr: 2 }} />
            <ListItemText primary="Dashboard" />
          </ListItem>
          <ListItem
            button
            selected={activeTab === "users"}
            onClick={() => setActiveTab("users")}
            sx={{ cursor: "pointer" }}
          >
            <PeopleIcon sx={{ mr: 2 }} />
            <ListItemText primary="Users" />
          </ListItem>
          <ListItem
            button
            selected={activeTab === "jobs"}
            onClick={() => setActiveTab("jobs")}
            sx={{ cursor: "pointer" }}
          >
            <BusinessCenterIcon sx={{ mr: 2 }} />
            <ListItemText primary="Jobs" />
          </ListItem>
        </List>
      </Drawer>

      {/* Main Content */}
      <Box sx={{ flexGrow: 1 }}>
        {/* Topbar */}
        <AppBar
          position="static"
          sx={{
            bgcolor: "#fff",
            color: "#111827",
            boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h6" sx={{ textTransform: "capitalize" }}>
              {activeTab}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => setPostJobOpen(true)}
              >
                Post a Job
              </Button>
            </Box>
          </Toolbar>
        </AppBar>

        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Users */}
              <Grid item xs={12} sm={6} md={3}>
                <MotionPaper
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  elevation={3}
                  sx={{
                    p: 3,
                    borderRadius: "16px",
                    textAlign: "center",
                    bgcolor: "#e3f2fd",
                  }}
                >
                  <PeopleIcon sx={{ fontSize: 40, color: "#1976d2" }} />
                  <Typography variant="h5" fontWeight="bold" mt={1}>
                    {stats.users}
                  </Typography>
                  <Typography variant="subtitle1">Total Users</Typography>
                </MotionPaper>
              </Grid>

              {/* Applicants */}
              <Grid item xs={12} sm={6} md={3}>
                <MotionPaper
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  elevation={3}
                  sx={{
                    p: 3,
                    borderRadius: "16px",
                    textAlign: "center",
                    bgcolor: "#fce4ec",
                  }}
                >
                  <WorkIcon sx={{ fontSize: 40, color: "#d81b60" }} />
                  <Typography variant="h5" fontWeight="bold" mt={1}>
                    {stats.applicants}
                  </Typography>
                  <Typography variant="subtitle1">Applicants</Typography>
                </MotionPaper>
              </Grid>

              {/* Jobs */}
              <Grid item xs={12} sm={6} md={3}>
                <MotionPaper
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  elevation={3}
                  sx={{
                    p: 3,
                    borderRadius: "16px",
                    textAlign: "center",
                    bgcolor: "#e8f5e9",
                  }}
                >
                  <BusinessCenterIcon sx={{ fontSize: 40, color: "#2e7d32" }} />
                  <Typography variant="h5" fontWeight="bold" mt={1}>
                    {stats.jobs}
                  </Typography>
                  <Typography variant="subtitle1">Total Jobs</Typography>
                </MotionPaper>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Users Table */}
        {activeTab === "users" && (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              All Users
            </Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.id}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        )}

        {/* Jobs Table */}
        {activeTab === "jobs" && (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              All Jobs
            </Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Job Name</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Job Type</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {jobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell>{job.id}</TableCell>
                    <TableCell>{job.job_name}</TableCell>
                    <TableCell>{job.description}</TableCell>
                    <TableCell>{job.job_type}</TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleViewJobDetails(job.id)}
                      >
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        )}

        {/*   Modals */}
        <JobDetailsModal
          open={open}
          onClose={handleClose}
          selectedJob={selectedJob}
        />

        <PostJobModal
          open={postJobOpen}
          onClose={() => setPostJobOpen(false)}
          onJobPosted={handleJobPosted}
        />
      </Box>
    </Box>
  );
}
