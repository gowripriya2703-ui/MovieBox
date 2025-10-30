import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./user.model.js";
import Movie from "./movie.model.js";

const Review = sequelize.define("Review", {
    text: { type: DataTypes.TEXT, allowNull: false },
    rating: { type: DataTypes.INTEGER, allowNull: false },
});

User.hasMany(Review);
Review.belongsTo(User);

Movie.hasMany(Review);
Review.belongsTo(Movie);

export default Review;