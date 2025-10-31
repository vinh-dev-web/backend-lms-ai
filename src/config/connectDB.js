require("dotenv").config();
const { Sequelize } = require("sequelize");

// Kết nối đến Supabase PostgreSQL
// const sequelize = new Sequelize(process.env.DATABASE_URL, {
//   dialect: "postgres",
//   dialectOptions: {
//     ssl: {
//       require: true,
//       rejectUnauthorized: false,
//     },
//     family: 4,
//   },
//   logging: false,
// });

// const connectDB = async () => {
//   try {
//     await sequelize.authenticate();
//     console.log(" Kết nối Supabase PostgreSQL thành công!");
//   } catch (error) {
//     console.error("Lỗi kết nối:", error);
//   }
// };

// module.exports = connectDB;

// Kết nối đến Xampp localhosst

const sequelize = new Sequelize("badminton_shop", "root", null, {
  host: "localhost",
  dialect: "mysql",
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

module.exports = connectDB;
