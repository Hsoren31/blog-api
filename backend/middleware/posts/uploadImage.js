import multer from "multer";

const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, //5MB
  fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith("image/")),
});

const single = imageUpload.single("file");

function uploadImage(req, res, next) {
  single(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ error: err.message });
    }
    if (err) return next(err);
    next();
  });
}

export { uploadImage };
