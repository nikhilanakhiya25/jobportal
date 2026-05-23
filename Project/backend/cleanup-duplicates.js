
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/jobportal').then(async () => {
  const Job = require('./models/Job');
  const Application = require('./models/Application');
  const User = require('./models/User');

  console.log('=== Cleaning up duplicate jobs ===\n');

  // Get all jobs
  const allJobs = await Job.find({});
  
  // Find duplicates by title
  const titleCount = {};
  const duplicates = [];
  
  for (const job of allJobs) {
    if (titleCount[job.title]) {
      titleCount[job.title].push(job);
    } else {
      titleCount[job.title] = [job];
    }
  }

  // Show duplicates and keep only first one for each title
  for (const title of Object.keys(titleCount)) {
    const jobs = titleCount[title];
    if (jobs.length > 1) {
      console.log('Duplicate: ' + title + ' - ' + jobs.length + ' copies');
      // Keep first, delete others
      for (let i = 1; i < jobs.length; i++) {
        console.log('  Deleting: ' + jobs[i]._id + ' (' + jobs[i].company + ')');
        await Application.deleteMany({ job: jobs[i]._id });
        await Job.findByIdAndDelete(jobs[i]._id);
      }
    }
  }

  console.log('\n=== Remaining Jobs ===');
  const remainingJobs = await Job.find({});
  console.log('Total: ' + remainingJobs.length);
  
  // Group by company
  const byCompany = {};
  for (const job of remainingJobs) {
    if (!byCompany[job.company]) byCompany[job.company] = [];
    byCompany[job.company].push(job.title);
  }
  
  console.log('\nJobs by Company:');
  for (const company of Object.keys(byCompany)) {
    console.log('- ' + company + ': ' + byCompany[company].join(', '));
  }

  // Show applications per job
  console.log('\n=== Applications per Job ===');
  for (const job of remainingJobs) {
    const apps = await Application.countDocuments({ job: job._id });
    console.log('- ' + job.title + ' (' + job.company + '): ' + apps + ' applications');
  }

  await mongoose.disconnect();
  console.log('\nDone');
  process.exit(0);
});


