import { Router } from "express";
import multer from "multer";
import { hashCertificateBytes } from "../../../src/utils/certificateHash.js";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 1,
  },
});

const receivePdf = upload.single("certificate");

router.post("/hash", (req, res, next) => {
  receivePdf(req, res, (error) => {
    if (error) {
      if (error instanceof Error && error.message === "File too large") {
        return res.status(413).json({
          error: "Certificate exceeds the 10 MB upload limit.",
        });
      }

      return res.status(400).json({
        error: "Unable to process the uploaded file.",
      });
    }

    next();
  });
}, (req, res) => {
  const file = req.file;

  if (!file) {
    return res.status(400).json({
      error: 'Upload a PDF using the multipart field "certificate".',
    });
  }

  // MIME types and filenames can be spoofed; check the PDF file signature too.
  if (!file.buffer.subarray(0, 5).equals(Buffer.from("%PDF-"))) {
    return res.status(415).json({
      error: "The uploaded file does not have a valid PDF signature.",
    });
  }

  const hash = hashCertificateBytes(file.buffer);

  return res.status(200).json({
    algorithm: "SHA-256",
    hash,
    fileSizeBytes: file.size,
    stored: false,
    message: "PDF hashed successfully. The file was processed in memory and not stored.",
  });
});

export default router;
