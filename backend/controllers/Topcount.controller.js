const RestaurantDonation = require("../models/RestaurantDonation.model");

exports.getTop5Restaurants = async (req, res) => {
  try {
    const topRestaurants = await RestaurantDonation.aggregate([
      {
        $group: {
          _id: "$restaurantEmail",
          count: { $sum: 1 },
          restaurantName: { $first: "$restaurantName" }, // Include the name
        },
      },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    res.status(200).json(topRestaurants);
  } catch (error) {
    res.status(500).json({ message: "Error fetching top restaurants", error });
  }
};


exports.getTop5Volunteers = async (req, res) => {
  try {
    const topVolunteers = await RestaurantDonation.aggregate([
      {
        $match: {
          assignedVolunteer: { $exists: true, $ne: null, $ne: "" }
        }
      },
      {
        $group: {
          _id: "$assignedVolunteer",
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 },
      {
        $project: {
          _id: 0,
          volunteerEmail: "$_id",
          count: 1
        }
      }
    ]);

    res.status(200).json(topVolunteers);
  } catch (error) {
    res.status(500).json({ message: "Error fetching top volunteers", error });
  }
};

