const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const monitorRouter = require('./routers/monitor.routes');
const ingestRouter = require('./routers/ingest.routes');

const app = express();
if(process.env.NODE_ENV==='production'){
    app.set('trust proxy', '127.0.0.1');
}else{
    app.set('trust proxy', false);
    app.use(cors({origin: 'http://localhost:5173',credentials: true}));
}
app.use(express.json());
app.use(cookieParser());
morgan.token('date', (req, res, tz) => {
    return new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Ho_Chi_Minh',hour12: false,
      year: 'numeric',month: '2-digit',day: '2-digit',
      hour: '2-digit',minute: '2-digit',second: '2-digit'
    });
});
app.use(morgan('[:date[clf]] :remote-addr :method :url :status :response-time ms'));

app.use('/api/monitor',monitorRouter);
app.use('/api/ingest',ingestRouter);

app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    next();
});
app.use(express.static(path.join(__dirname,'../dist')));
app.get('/*', (req, res) => {
    res.sendFile(path.join(__dirname,'../dist','index.html'))
})

module.exports = app;