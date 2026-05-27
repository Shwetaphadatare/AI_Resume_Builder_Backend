import { ResumeModel } from "../models/resume.model.js";
import {
  HTTP_BAD_REQUEST,
  HTTP_INTERNAL_SERVER_ERROR,
  HTTP_NOT_FOUND,
  HTTP_OK,
  HTTP_CREATED,
} from "../utils/httpStatusCodes.js";

const createResume = async (req, res) => {
  try {
    const { user_Id, resume_name } = req.body;

    if (!user_Id || !resume_name) {
      return res
        .status(HTTP_BAD_REQUEST)
        .send("User_id and resume name both required!");
    }

    const data = await ResumeModel.create({
      user_Id,
      resume_name,
    });

    if (!data) {
      return res
        .status(HTTP_INTERNAL_SERVER_ERROR)
        .send("Error creating resume");
    }

    return res.status(HTTP_OK).send(data);
  } catch (error) {
    return res
      .status(HTTP_INTERNAL_SERVER_ERROR)
      .send(error.message || "Internal Server Error");
  }
};

const getAllResume = async (req, res) => {
  try {
    const { user_Id } = req.params;

    if (!user_Id) {
      res.status(HTTP_BAD_REQUEST).send("user Id required");
    }
    const data = await ResumeModel.find({ user_Id: user_Id });
    if (!data) {
      res.status(HTTP_OK).send([]);
    }
    res.status(HTTP_OK).send(data);
  } catch (error) {
    res.status(HTTP_INTERNAL_SERVER_ERROR).send(error);
  }
};

const addPersonalDetails = async (req, res) => {
  try {
    const { firstName, lastName, jobTitle, address, phone, email } = req.body;
    const { Id } = req.params;
    if (!firstName || !lastName || !jobTitle || !address || !phone || !email) {
      res.status(HTTP_BAD_REQUEST).send("All fields are required!");
    }

    const data = await ResumeModel.findByIdAndUpdate(
      Id,
      {
        firstName,
        lastName,
        jobTitle,
        address,
        phone,
        email,
      },
      {
        new: true,
      }
    );
    if (!data) {
      res.status(HTTP_INTERNAL_SERVER_ERROR).send("error while updating data");
    }

    res.status(HTTP_OK).json({ message: "Updated Succesfully!", data });
  } catch (error) {
    res.status(HTTP_INTERNAL_SERVER_ERROR).send(error);
  }
};

const addSummary = async (req, res) => {
  try {
    const { summary } = req.body;
    const { Id } = req.params;

    if (!summary) {
      res.status(HTTP_BAD_REQUEST).send("summary is required!");
    }

    const data = await ResumeModel.findByIdAndUpdate(
      Id,
      { summary },
      { new: true }
    );
    if (!data) {
      res.status(HTTP_INTERNAL_SERVER_ERROR).send("error to update summary!");
    }
    res.status(HTTP_OK).send(data);
  } catch (error) {
    res.status(HTTP_INTERNAL_SERVER_ERROR).send(error);
  }
};

const addExperience = async (req, res) => {
  try {
    const { experiences } = req.body;
    const { Id } = req.params;

    if (!experiences || !Array.isArray(experiences)) {
      return res
        .status(HTTP_BAD_REQUEST)
        .send("Experiences should be an array.");
    }

    for (let exp of experiences) {
      const {
        city,
        companyName,
        endDate,
        startDate,
        state,
        title,
        workSummary,
        isPresent,
      } = exp;

      if (
        !city ||
        !companyName ||
        !startDate ||
        !state ||
        !title ||
        !workSummary
      ) {
        return res
          .status(HTTP_BAD_REQUEST)
          .send("All fields are required for each experience!");
      }
      if (!isPresent && !endDate) {
        return res
          .status(HTTP_BAD_REQUEST)
          .send("End date is required unless currently working!");
      }
    }

    const resume = await ResumeModel.findById(Id);

    if (!resume) {
      return res.status(HTTP_NOT_FOUND).send("Resume not found!");
    }

    resume.experiences = experiences.map((exp) => ({
      ...exp,
      endDate: exp.isPresent ? null : exp.endDate,
    }));

    await resume.save();

    return res.status(HTTP_OK).send("Experiences updated successfully!");
  } catch (error) {
    return res.status(HTTP_INTERNAL_SERVER_ERROR).send(error.message);
  }
};

const addProjects = async (req, res) => {
  try {
    const { projects } = req.body;
    const { Id } = req.params;

    if (!projects || !Array.isArray(projects)) {
      return res.status(HTTP_BAD_REQUEST).send("projects should be an array.");
    }

    for (let project of projects) {
      const { title, desc } = project;

      if (!title || !desc) {
        return res
          .status(HTTP_BAD_REQUEST)
          .send("All fields are required for each projects!");
      }
    }

    const resume = await ResumeModel.findById(Id);

    if (!resume) {
      return res.status(HTTP_NOT_FOUND).send("Resume not found!");
    }

    resume.projects = projects;

    await resume.save();

    return res.status(HTTP_OK).send("Projects updated successfully!");
  } catch (error) {
    return res.status(HTTP_INTERNAL_SERVER_ERROR).send(error.message);
  }
};

const addEducation = async (req, res) => {
  try {
    const { educations } = req.body;
    const { Id } = req.params;

    if (!educations || !Array.isArray(educations)) {
      return res
        .status(HTTP_BAD_REQUEST)
        .send("Educations should be an array.");
    }

    for (let edu of educations) {
      const { universityName, degree, major, startDate, endDate, score } = edu;

      if (
        !universityName ||
        !degree ||
        !major ||
        !startDate ||
        !endDate ||
        !score
      ) {
        return res
          .status(HTTP_BAD_REQUEST)
          .send("All fields are required for each education!");
      }
    }

    const resume = await ResumeModel.findById(Id);

    if (!resume) {
      return res.status(HTTP_NOT_FOUND).send("Resume not found!");
    }

    resume.educations = educations;

    await resume.save();

    return res.status(HTTP_OK).send("educations updated successfully!");
  } catch (error) {
    return res.status(HTTP_INTERNAL_SERVER_ERROR).send(error.message);
  }
};

const addSkills = async (req, res) => {
  try {
    const { skills } = req.body;
    const { Id } = req.params;

    if (!skills || !Array.isArray(skills)) {
      return res.status(HTTP_BAD_REQUEST).send("skills should be an array.");
    }

    for (let skill of skills) {
      const { name, rating } = skill;

      if (!name || !rating) {
        return res
          .status(HTTP_BAD_REQUEST)
          .send("All fields are required for each skills!");
      }
    }

    const resume = await ResumeModel.findById(Id);

    if (!resume) {
      return res.status(HTTP_NOT_FOUND).send("Resume not found!");
    }

    resume.skills = skills;

    await resume.save();

    return res.status(HTTP_OK).send("skills updated successfully!");
  } catch (error) {
    return res.status(HTTP_INTERNAL_SERVER_ERROR).send(error.message);
  }
};

const getResumeDetails = async (req, res) => {
  try {
    const { Id } = req.params;
    if (!Id) {
      res.status(HTTP_BAD_REQUEST).send("Resume Id is required!");
    }
    const data = await ResumeModel.findById(Id);
    if (!data) {
      res.status(HTTP_BAD_REQUEST).send("ID is not valid");
    }
    res.status(HTTP_OK).send(data);
  } catch (error) {
    res.status(HTTP_INTERNAL_SERVER_ERROR).send(error);
  }
};

const setTheme = async (req, res) => {
  try {
    const { Id } = req.params;
    const { themeColor } = req.body;

    if (!Id) {
      return res.status(HTTP_BAD_REQUEST).send("ID is required!"); // Return here to stop further execution
    }

    if (!themeColor) {
      return res.status(HTTP_BAD_REQUEST).send("Theme color is required!"); // Additional validation
    }

    const data = await ResumeModel.findByIdAndUpdate(
      Id,
      { themeColor },
      { new: true }
    );

    if (!data) {
      return res.status(HTTP_NOT_FOUND).send("Resume not found"); // Changed to HTTP_NOT_FOUND as it's a 'not found' situation
    }

    res.status(HTTP_OK).json({
      message: "Theme color updated successfully",
      data: data,
    }); // Sending a meaningful response
  } catch (error) {
    console.error(error);
    res
      .status(HTTP_INTERNAL_SERVER_ERROR)
      .send("Server error occurred while updating the theme color");
  }
};

const deleteResume = async (req, res) => {
  try {
    const { Id } = req.params;
    if (!Id) {
      res.send(HTTP_BAD_REQUEST).send("Resume ID is required!");
    }

    const response = await ResumeModel.findByIdAndDelete(Id);
    if (!response) {
      res.status(HTTP_INTERNAL_SERVER_ERROR).send("Error to delete resume!");
    }
    res.status(HTTP_OK).send("Resume deleted Succesfully!");
  } catch (error) {
    res.status(HTTP_INTERNAL_SERVER_ERROR).send(error);
  }
};

const renameResume = async (req, res) => {
  try {
    const { resumeTitle } = req.body;
    const { Id } = req.params;

    if (!resumeTitle) {
      res.status(HTTP_BAD_REQUEST).send("Resume Title is required!");
    }
    if (!Id) {
      res.status(HTTP_BAD_REQUEST).send("Resume Id is required!");
    }
    const response = await ResumeModel.findByIdAndUpdate(
      Id,
      { resume_name: resumeTitle },
      { new: true }
    );
    if (!response) {
      res.status(HTTP_INTERNAL_SERVER_ERROR).send("Internal server Error");
    }
    res.status(HTTP_OK).send("Renamed successfully!");
  } catch (error) {
    res.status(HTTP_INTERNAL_SERVER_ERROR).send(error);
  }
};

export {
  createResume,
  getAllResume,
  addPersonalDetails,
  addSummary,
  addExperience,
  addProjects,
  addEducation,
  addSkills,
  getResumeDetails,
  setTheme,
  deleteResume,
  renameResume,
};
