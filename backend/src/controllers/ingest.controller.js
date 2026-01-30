const pushToStream = require( "../services/producer.service");

exports.ingest = async (req, res) => {
  try {
    const payload = req.body;
    const { time, kp, ki, kd, tempSp, humidSp, tempPv, humidPv, co2Pv, actuatorState} = payload;
    
    const event = [
      "tm", time,
      "kp", kp,
      "ki", ki,
      "kd", kd,
      'ts',tempSp,
      'hs',humidSp,
      't', tempPv,
      'h',humidPv,
      'c',co2Pv,
      'as',actuatorState
    ]
    await pushToStream(event);
    return res.status(200).json({ 
        success: true,
        message: "Queued"
    });
  } catch (e) {
    if(process.env.NODE_ENV !== 'production'){
      console.error(e);
    }
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}