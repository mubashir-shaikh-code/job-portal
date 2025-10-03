const express = require("express");
const router = express.Router();
const adminController = require("../Controllers/admincontroller");

// Dashboard stats
router.get("/stats", adminController.getAdminStats);

// Users
router.get("/users", adminController.getAllUsers);

// Applicants
router.get("/applicants", adminController.getAllApplicants);
router.get("/applicants/:id", adminController.getApplicantDetails); // new route

// Jobs
router.get("/jobs", adminController.getAllJobs);
router.get("/jobs/:id", adminController.getJobDetails);
router.post("/jobs", adminController.postJob);

//download resume
router.get("/applicants/:id/resume", adminController.downloadApplicantResume);

module.exports = router;
