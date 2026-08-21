const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    personalInfo: {
      fullName: {
        type: String,
        default: "",
      },

      email: {
        type: String,
        default: "",
      },

      phone: {
        type: String,
        default: "",
      },

      address: {
        type: String,
        default: "",
      },

      summary: {
        type: String,
        default: "",
      },
    },

    education: [
      {
        degree: String,
        institution: String,
        startYear: String,
        endYear: String,
        description: String,
      },
    ],

    experience: [
      {
        company: String,
        position: String,
        startDate: String,
        endDate: String,
        description: String,
      },
    ],

    projects: [
      {
        title: String,
        description: String,
        technologies: [String],
        github: String,
        liveUrl: String,
      },
    ],

    // ✅ FIXED
    skills: {
      type: [String],
      default: [],
    },

    certifications: [
      {
        name: String,
        organization: String,
        year: String,
      },
    ],

    template: {
      type: String,
      default: "modern",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Resume", resumeSchema);