const Bull = require('bull');

const myFirstQueue = new Bull('my-first-queue', {
    redis: {
        host: process.env.REDIS_HOST || 'redis',
        port: process.env.REDIS_PORT || 6379
    }
});

async function createJob() {

  const job = await myFirstQueue.add({
    foo: 'bar'
  });

  console.log('Job created:', job.id);
  return job;
}

// for (let i = 0; i < 10; i++) {
//   createJob().catch(console.error);
// }

async function transcribeJob() {
  const job = await myFirstQueue.add({
    "input": {
      "url": "http://10.172.30.110:58473/public/output_file.wav"
    }
  });
  console.log('Job created:', job.id);
  return job;
}

for (let i = 0; i < 3; i++) {
  transcribeJob().catch(console.error);
}
