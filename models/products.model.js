import db from "./db.config.js";

class Product {
    static getAll(result) {
        db.query("SELECT * FROM products", (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        });
    }

    static getById(id, result) {
        db.query("SELECT * FROM products WHERE id = ?", [id], (err, res) => {
            if (err) result(err, null);
            else result(null, res[0]);
        });
    }

    static create(data, result) {
        db.query("INSERT INTO products SET ?", data, (err, res) => {
            if (err) result(err, null);
            else result(null, { id: res.insertId, ...data });
        });
    }

    static update(id, data, result) {
        db.query("UPDATE products SET ? WHERE id = ?", [data, id], (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        });
    }

    static delete(id, result) {
        db.query("DELETE FROM products WHERE id = ?", [id], (err, res) => {
            if (err) result(err, null);
            else result(null, res);
        });
    }
}

export default Product;
