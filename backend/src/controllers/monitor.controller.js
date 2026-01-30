const logger = require('../utils/logger.util');
const getPool = require('../db/mySqlConnection');

exports.live = async(req,res)=>{
    try{
        const pool = getPool('test');
        const sql = `
            SELECT 
                time as timestamp,
                DATE_FORMAT(time,'%H:%i:%s') as time,
                kp,
                ki,
                kd,
                temp_sp as tempSp,
                humid_sp as humidSp,
                temp_pv as temp,
                humid_pv as humid,
                co2_pv as co2,
                actuator_state as actuator
            FROM data
            ORDER BY timestamp DESC 
            LIMIT 1
        `
        const [results] = await pool.query(sql);
        res.status(200).json({
            success : true,
            message : "User retrieved successfully",
            data : results[0]
        })
    
    }catch(e){
        if (process.env.NODE_ENV !== 'production') {
            console.log(e);
        };
        logger.error('[Monitor] Failed to get live data: '+ e);
        res.status(500).json({success: false,message: "Internal Server Error"});
    }
}
exports.day = async(req,res)=>{
    try{
        const date = req.query.date;
        if(!date){
            return res.status(400).json({
                success : true,
                message : "Bad request"
            })
        }
        const pool = getPool('test');
        const sql = `
            SELECT 
                DATE_FORMAT(time,'%H:%i:%s') as time,
                kp,
                ki,
                kd,
                temp_sp as tempSp,
                humid_sp as humidSp,
                temp_pv as temp,
                humid_pv as humid,
                co2_pv as co2
            FROM data
            WHERE 
                time >= ?
                AND time <= ?
            ORDER BY time ASC 
        `
        const [results] = await pool.query(sql,[`${date} 00:00:00`,`${date} 23:59:59`]);
        res.status(200).json({
            success : true,
            message : "User retrieved successfully",
            data : results
        })
    
    }catch(e){
        if (process.env.NODE_ENV !== 'production') {
            console.log(e);
        };
        logger.error('[Monitor] Failed to get date data: '+ e);
        res.status(500).json({success: false,message: "Internal Server Error"});
    }
}