const Bull = require('bull');
const myFirstQueue = new Bull('my-first-queue');

async function createJob() {
  
  const job = await myFirstQueue.add({
    foo: 'bar'
  });
  
  console.log('Job created:', job.id);
  return job;
}

for (let i = 0; i < 10; i++) {
  createJob().catch(console.error);
}
