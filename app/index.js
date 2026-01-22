const express = require('express');
const app = express();

/**
 * Root endpoint
 * When someone opens the app URL, this runs
 */
app.get('/', (req, res) => {
  res.send('CI/CD Pipeline with Jenkins, Docker, Kubernetes & AWS');
});

/**
 * Start the server
 * App listens on port 3000
 */
app.listen(3000, () => {
  console.log('Application running on port 3000');
});
