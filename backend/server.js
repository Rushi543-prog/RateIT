const express = require('express');
const cors = require('cors');
const db = require('./utils/db');
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));

app.use( "/api/stores", require("./routes/storeRoutes"));

app.use( "/api/ratings", require("./routes/ratingRoutes"));

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
