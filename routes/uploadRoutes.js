const express = require("express");
const router = express.Router();

const { PutObjectCommand } = require("@aws-sdk/client-s3");

const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const { v4: uuidv4 } = require("uuid");

const r2 = require("../config/r2");

router.get("/presigned-url", async (req, res) => {

  try {

    const fileType = req.query.fileType;

    const fileName = `${uuidv4()}`;

    const command = new PutObjectCommand({

      Bucket: process.env.R2_BUCKET_NAME,

      Key: fileName,

      ContentType: fileType,

    });

    const uploadUrl = await getSignedUrl(
      r2,
      command,
      {
        expiresIn: 60 * 5,
      }
    );

    const fileUrl =
      `${process.env.R2_PUBLIC_URL}/${fileName}`;

    res.json({
      uploadUrl,
      fileUrl,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });

  }

});

module.exports = router;
