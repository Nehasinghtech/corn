// const cron = require("node-cron");

// console.log("Application started");

// cron.schedule("* * * * *", () => {
//   console.log("Cron job is running:", new Date());
// });

const cron = require("node-cron");

cron.schedule("*/1 * * * *", () => {
  console.log("Job runs every 5 minutes");
});
