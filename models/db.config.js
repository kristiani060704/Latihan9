import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "dbpraktikum8"
});

db.connect((err) => {
  if (err) throw err;
  console.log("Terhubung ke MySQL.");
});

export default db;
