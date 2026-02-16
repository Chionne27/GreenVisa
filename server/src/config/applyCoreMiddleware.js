const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');

const { ensureGuestSession } = require('../middleware/guestSession');
const { uploadDir } = require('./upload');

const applyCoreMiddleware = (app) => {
  app.use(express.static('img'));
  app.use('/uploaded_img', express.static(uploadDir));

  app.use(cookieParser());
  app.use(express.json());
  app.use(
    cors({
      origin: ['http://localhost:5173', 'http://vps-0fde778b.vps.ovh.net:5173'],
      credentials: true,
    }),
  );
  app.use(express.urlencoded({ extended: true }));
  app.use(bodyParser.json());
  app.use(ensureGuestSession);
};

module.exports = {
  applyCoreMiddleware,
};
