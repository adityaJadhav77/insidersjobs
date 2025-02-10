import Job from "../models/Job.js";

// get all jobs
export const getJobs = async (req, res) => {
  try {
    //get the jobs where visible property is true .
    const jobs = await Job.find({ visible: true }).populate({
      path: "companyId",
      select: "-password",
    });

    res.send({
      success: true,
      jobs,
    });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
};

// get a single job by id
export const getJbById = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Job.findById(id).populate({
      path: "companyId",
      select: "-password",
    });

    if (!job) {
      return res.send({
        success: false,
        message: "Job not found",
      });
    }

    res.send({
      success: true,
      job,
    });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
};
