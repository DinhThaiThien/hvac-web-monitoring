const consumer = require( "../services/consumer.service");

setInterval(async () => {
  try {
    await consumer();
  } catch (err) {
    console.error("Consumer error:", err);
  }
}, 10000);