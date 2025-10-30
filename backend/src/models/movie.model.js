import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Movie = sequelize.define("Movie", {
    title: { type: DataTypes.STRING, allowNull: false },
    year: { type: DataTypes.INTEGER, allowNull: false },
    genre: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: false },
    rating: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }, // 0–5
});

export default Movie;