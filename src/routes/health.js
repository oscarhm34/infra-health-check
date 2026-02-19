const { Router } = require('express');

const router = Router();

router.get('/health', (req, res) => {
  const memoryUsage = process.memoryUsage();

  res.json({
    status: 'ok',
    uptime: `${Math.floor(process.uptime())}s`,
    memory: {
      rss: `${(memoryUsage.rss / 1024 / 1024).toFixed(2)} MB`,
      heapUsed: `${(memoryUsage.heapUsed / 1024 / 1024).toFixed(2)} MB`,
      heapTotal: `${(memoryUsage.heapTotal / 1024 / 1024).toFixed(2)} MB`,
    },
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
