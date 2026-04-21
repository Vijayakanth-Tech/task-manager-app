const emailQueue = require("../queues/email.queue");
const { sendEmail } = require("../utils/mailer");

emailQueue.process(async (job) => {
  console.log("JOB RECEIVED:", job.data);

  const { to, subject, text } = job.data;

  await sendEmail(to, subject, text);

  console.log("EMAIL SENT");
});
