const express = require("express");
const router = express.Router();
const jobController = require("../Controllers/jobcontroller");

router.get("/", jobController.getJobs);
router.post("/:id/apply", jobController.applyForJob); 

module.exports = router;
