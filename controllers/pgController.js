const PG = require("../models/PG");
const mongoose = require("mongoose");

const addPG = async (req, res) => {
  try {
    const {
      name,
      location,
      address,
      rent,
      availableRooms,
      gender,
      amenities,
      description,
      contactNumber,
    } = req.body;

    // Validation
    if (
      !name ||
      !location ||
      !address ||
      !rent ||
      availableRooms === undefined ||
      !gender ||
      !contactNumber
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    if (rent <= 0) {
      return res.status(400).json({
        success: false,
        message: "Rent must be greater than 0.",
      });
    }

    if (availableRooms < 0) {
      return res.status(400).json({
        success: false,
        message: "Available rooms cannot be negative.",
      });
    }

    const imagePaths = req.files.map(file =>
  file.path.replace(/\\/g, "/")
);
    // Create PG
    const pg = await PG.create({
      name,
      location,
      address,
      rent,
      availableRooms,
      gender,
      amenities,
      description,
      contactNumber,
      owner: req.user.id,
      images: imagePaths,
    });

    res.status(201).json({
      success: true,
      message: "PG added successfully.",
      pg,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getAllPGs = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const pgs = await PG.find({})
      .populate("owner", "name phone")
      .skip(skip)
      .limit(limit);

    const total = await PG.countDocuments();

    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalPGs: total,
      pgs,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const searchPGs = async (req, res) => {
  try {
    const { location } = req.query;

    if (!location) {
      return res.status(400).json({
        success: false,
        message: "Location is required",
      });
    }

    const pgs = await PG.find({
      location: { $regex: location, $options: "i" },
    }).populate("owner", "name phone");

    res.status(200).json({
      success: true,
      count: pgs.length,
      pgs,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const filterPGs = async (req, res) => {
  try {
    const { location, gender, minRent, maxRent } = req.query;

    const filter = {};

    if (location) {
      filter.location = {
        $regex: location,
        $options: "i",
      };
    }

    if (gender) {
      filter.gender = gender;
    }

    if (minRent || maxRent) {
      filter.rent = {};

      if (minRent) {
        filter.rent.$gte = Number(minRent);
      }

      if (maxRent) {
        filter.rent.$lte = Number(maxRent);
      }
    }

    const pgs = await PG.find(filter).populate(
      "owner",
      "name phone"
    );

    res.status(200).json({
      success: true,
      count: pgs.length,
      pgs,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};



const getSinglePG = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if ID format is valid
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid PG ID",
      });
    }

    const pg = await PG.findById(id).populate(
      "owner",
      "name email phone"
    );

    if (!pg) {
      return res.status(404).json({
        success: false,
        message: "PG not found",
      });
    }

    res.status(200).json({
      success: true,
      pg,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};




const updatePG = async (req, res) => {
  try {
    const { id } = req.params;

    // Check valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid PG ID",
      });
    }

    // Find PG
    const pg = await PG.findById(id);

    if (!pg) {
      return res.status(404).json({
        success: false,
        message: "PG not found",
      });
    }

    // Check ownership
    if (pg.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this PG",
      });
    }

    // Update PG
    const updatedPG = await PG.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "PG updated successfully",
      pg: updatedPG,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};



 const deletePG = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if ID is valid
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid PG ID",
      });
    }

    // Find PG
    const pg = await PG.findById(id);

    if (!pg) {
      return res.status(404).json({
        success: false,
        message: "PG not found",
      });
    }

    // Check ownership
    if (pg.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this PG",
      });
    }

    // Delete PG
    await PG.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "PG deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getOwnerPGs = async (req, res) => {

  try {

    const pgs = await PG.find({
      owner: req.user.id
    });

    res.status(200).json({
      success: true,
      pgs,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success:false,
      message:"Internal Server Error",
    });

  }

};
module.exports = {
  addPG,
  getAllPGs,
  searchPGs,
  filterPGs,
  getOwnerPGs,
  getSinglePG,
  updatePG,
  deletePG,
};
 