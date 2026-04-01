
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', require('./routes/auth'));
app.use('/visitors', require('./routes/visitors'));
app.use('/activities', require('./routes/activities'));

app.listen(3000, () => console.log("Server running on port 3000"));
