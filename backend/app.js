const express = require('express');
const cors = require('cors');
const doctorsRouter = require('./routes/doctors');

const app = express();
app.use(cors());
app.use('/api/doctors', doctorsRouter);

const PORT = 4000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
