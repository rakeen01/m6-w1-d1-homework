const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const serverApp = express();

serverApp.use(cors());
serverApp.use(bodyParser.json());
require('./app/models/inventory.model.js');
require('dotenv').config();
const mongoose = require('mongoose');
require('./app/routes/inventory.router.js')(serverApp);

mongoose.connect(process.env.DATABASE);

mongoose.connection.on('error', error => {
    console.log('MongoDB connection error: ' + error);
});

mongoose.connection.on('connected', () => {
    console.log('MongoDB connection open');
});

const listener = serverApp.listen(8080, function () {
    const host = listener.address().address;
    const port = listener.address().port;
    console.log(`Server is running at http://${host}:${port}`);
});
