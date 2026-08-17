const cloudinary = require('../config/cloudinary');

exports.uploadImage = async (req, res, next) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ message: 'No image provided' });
    const upload = await cloudinary.uploader.upload(image, { folder: 'sweet-oven' });
    res.json({ url: upload.secure_url, public_id: upload.public_id });
  } catch (error) {
    next(error);
  }
};
