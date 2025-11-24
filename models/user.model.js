import db from "../models/db.config.js"; // sesuaikan path

class User {
  static getAll(result) {
    db.query("SELECT * FROM users", (err, res) => {
      if (err) result(err, null);
      else result(null, res);
    });
  }

  static getById(id, result) {
    db.query("SELECT * FROM users WHERE id = ?", [id], (err, res) => {
      if (err) result(err, null);
      else result(null, res[0]);
    });
  }

  static create(data, result) {
    db.query("INSERT INTO users SET ?", data, (err, res) => {
      if (err) result(err, null);
      else result(null, { id: res.insertId, ...data });
    });
  }

  static update(id, data, result) {
    db.query("UPDATE users SET ? WHERE id = ?", [data, id], (err, res) => {
      if (err) result(err, null);
      else result(null, res.affectedRows > 0);
    });
  }

  static delete(id, result) {
    db.query("DELETE FROM users WHERE id = ?", [id], (err, res) => {
      if (err) result(err, null);
      else result(null, res.affectedRows > 0);
    });
  }
}

export default User;
