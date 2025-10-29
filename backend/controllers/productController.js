// controllers/productController.js
import Product from "../models/productModel.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper: Get full image URL
const getImageUrl = (filename, req) => {
  return filename 
    ? `${req.protocol}://${req.get("host")}/uploads/${filename}`
    : null;
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    // Add full image URL for each product
    const productsWithImages = products.map((p) => ({
      ...p._doc,
      image: getImageUrl(p.image, req),
    }));
    res.json(productsWithImages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    // Use uploaded filename if file exists, else use body (for backward compatibility)
    const image = req.file ? req.file.filename : req.body.image;

    const product = new Product({
      ...req.body,
      image,
    });

    const saved = await product.save();
    res.status(201).json({
      ...saved._doc,
      image: getImageUrl(saved.image, req),
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const image = req.file ? req.file.filename : req.body.image;

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { ...req.body, image },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({
      ...updated._doc,
      image: getImageUrl(updated.image, req),
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};