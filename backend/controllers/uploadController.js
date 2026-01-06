const cloudinary = require("../config/cloudinary");
const Upload = require("../models/Upload");

exports.uploadFile = async (req, res) => {
  console.log("🔥 Upload endpoint hit");

  if (!req.file) {
    console.log("❌ No file received");
    return res.status(400).json({ error: "No file uploaded" });
  }

  console.log("✅ File received:", req.file.originalname);

  cloudinary.uploader.upload_stream(
    {
      folder: "secure_uploads",
      resource_type: "auto"
    },
    (error, result) => {
      if (error) {
        console.error("❌ Cloudinary error:", error);
        return res.status(500).json(error);
      }

      console.log("✅ Uploaded to Cloudinary:", result.secure_url);

      Upload.add({
        url: result.secure_url,
        public_id: result.public_id
      });

      res.json({
        secure_url: result.secure_url
      });
    }
  ).end(req.file.buffer);
};

exports.deleteFile = async (req, res) => {
  await cloudinary.uploader.destroy(req.params.public_id);
  res.json({ message: "File deleted" });
};

exports.history = (req, res) => {
  res.json(Upload.all());
};
