import Product from "../models/products.model.js";

// GET semua produk
export const getProducts = (req, res) => {
  Product.getAll((err, data) => {
    if (err) {
      return res.status(500).json({
        message: "Gagal mengambil data produk",
        error: err
      });
    }
    res.json(data);
  });
};

// GET produk by id
export const getProductById = (req, res) => {
  const id = req.params.id;

  Product.getById(id, (err, data) => {
    if (err) {
      return res.status(500).json({
        message: "Gagal mengambil produk",
        error: err
      });
    }

    if (!data) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }

    res.json(data);
  });
};

// POST tambah produk
export const createProduct = (req, res) => {
  const newProduct = {
    nama: req.body.nama,
    deskripsi: req.body.deskripsi,
    harga: req.body.harga,
    foto: req.body.foto
  };

  Product.create(newProduct, (err, data) => {
    if (err) {
      return res.status(400).json({
        message: "Gagal menambah produk",
        error: err
      });
    }

    res.status(201).json({
      message: "Produk berhasil ditambahkan",
      data
    });
  });
};

// PUT update produk
export const updateProduct = (req, res) => {
  const id = req.params.id;

  Product.update(id, req.body, (err, data) => {
    if (err) {
      return res.status(400).json({
        message: "Gagal update produk",
        error: err
      });
    }

    if (data.affectedRows === 0) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }

    res.json({ message: "Produk berhasil diupdate" });
  });
};

// DELETE produk
export const deleteProduct = (req, res) => {
  const id = req.params.id;

  Product.delete(id, (err, data) => {
    if (err) {
      return res.status(400).json({
        message: "Gagal hapus produk",
        error: err
      });
    }

    if (data.affectedRows === 0) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }

    res.json({ message: "Produk berhasil dihapus" });
  });
};
