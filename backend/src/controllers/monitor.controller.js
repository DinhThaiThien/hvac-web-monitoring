const logger = require('../utils/logger.util');
const getPool = require('../db/mySqlConnection');

exports.live = async(req,res)=>{
    try{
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
                co2_pv as co2,
                actuator_state as actuator
            FROM data
            ORDER BY time DESC 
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
        logger.error('[Adv controller] Failed to get IGBT temp: '+ e);
        res.status(500).json({success: false,message: "Internal Server Error"});
    }
}