const Favorite = require("../models/Favorite");
const PG = require("../models/PG");

const addFavorite = async (req, res) => {
  try {

    const { pgId } = req.body;

    // Check if PG exists
    const pg = await PG.findById(pgId);

    if (!pg) {
      return res.status(404).json({
        success: false,
        message: "PG not found.",
      });
    }

    // Check if already added
    const alreadyExists = await Favorite.findOne({
      user: req.user.id,
      pg: pgId,
    });

    if (alreadyExists) {
      return res.status(400).json({
        success: false,
        message: "PG already in favorites.",
      });
    }

    // Create favorite
    const favorite = await Favorite.create({
      user: req.user.id,
      pg: pgId,
    });

    res.status(201).json({
      success: true,
      message: "Added to favorites.",
      favorite,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }
};

const getFavorites = async (req, res) => {
  try {

    const favorites = await Favorite.find({
      user: req.user.id,
    })
      .populate("pg")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalFavorites: favorites.length,
      favorites,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }
};

const removeFavorite = async (req, res) => {
  try {

    const { id } = req.params;

    const favorite = await Favorite.findById(id);

    if (!favorite) {
      return res.status(404).json({
        success: false,
        message: "Favorite not found.",
      });
    }

    // Only the owner can remove it
    if (favorite.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Access Denied.",
      });
    }

    await favorite.deleteOne();

    res.status(200).json({
      success: true,
      message: "Favorite removed successfully.",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }
};
module.exports = {
  addFavorite,
  getFavorites,
  removeFavorite,
};