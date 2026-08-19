require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');

const dataSiswaRoutes = require('./routes/dataSiswaRoute');

app.use(cors());
app.use(express.json());

app.use('/api/datasiswa', dataSiswaRoutes);

app.use((err, req,res,next)=>{
    console.error(err);
    res.status(err.status || 500).json({error : err.message || 'Internal Server Error'});
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log(`Server berjalan pada port ${PORT}`);  
})