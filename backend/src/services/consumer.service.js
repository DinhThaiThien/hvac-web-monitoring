const getPool = require('../db/mySqlConnection');
const getRedisConnection = require('../db/redisConnection');
const logger = require('../utils/logger.util');

const redis = getRedisConnection();

const groupEvent = async (entries) => {
    const grouped = [];
    for (const [id, fields] of entries) {
        const time = fields[1];
        const kp = fields[3];
        const ki = fields[5];
        const kd = fields[7];
        const tempSp = fields[9];
        const humidSp = fields[11];
        const tempPv = fields[13];
        const humidPv = fields[15];
        const co2Pv = fields[17];
        const actuatorState = fields[19];

        const data = [time, kp, ki, kd, tempSp, humidSp, tempPv, humidPv, co2Pv, actuatorState]
        grouped.push(data);
        await redis.xdel("data_stream", id);
    }
    return grouped;
}
async function consumer() {
    const entries = await redis.xrange("data_stream", "-", "+");
    if (entries.length === 0) {
        if (process.env.NODE_ENV !== 'production') {
            console.log("No events in stream");
        }
        return;
    }
    if (process.env.NODE_ENV !== 'production') {
        console.log(entries.length);
    }
    const grouped = await groupEvent(entries);
    
    //insert to database
    try {
        const pool = getPool('test');
        const sql = `
            INSERT INTO data
                (time, kp, ki, kd, temp_sp, humid_sp, temp_pv, humid_pv, co2_pv, actuator_state)
            VALUES ?
        `
        await pool.query(sql,[grouped])
    } catch (e) {
        if (process.env.NODE_ENV !== 'production') {
            console.log(e);
            logger.error(`[Consumer failed] ${e}`)
        }
    } 
}
module.exports = consumer;