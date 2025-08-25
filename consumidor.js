const Bull = require('bull');
const axios = require('axios');

const myFirstQueue = new Bull('my-first-queue', {
    redis: {
        host: process.env.REDIS_HOST || 'redis',
        port: process.env.REDIS_PORT || 6379
    }
});

myFirstQueue.process(async (job) => {
    console.log('Processing job:', job.id, 'with data:', job.data);
    return doTranscribe(job.data);
});

async function doTranscribe(data) {
    // console.log('Transcribing data:', data);
    // Simulate transcription process
    try {
        const wordSpottingHost = process.env.WORD_SPOTTING_HOST || 'word-spotting';
        const result = await axios.post(`http://${wordSpottingHost}:8000/transcribe`, data);
        console.log('Transcription result:', result.data);
    } catch (error) {
        console.error('Error during transcription:', error.response ? error.response.data : error.message);
    }
    // axios.post('http://localhost:8000/transcribe', data).then(response => {
    //     console.log('Transcription result:', response.data);
    // }).catch(error => {
    //     console.error('Error during transcription:', error);
    // });
}

function doSomething(data) {
    // Simulate some processing
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Processed data:', data);
            resolve();
        }, 1000);
    });
}

function doPythonScript(data) {
    // Simulate some processing and run Python script
    return new Promise((resolve, reject) => {
        const { exec } = require('child_process');

        setTimeout(() => {
            console.log('Processed data:', data);

            // Execute Python script
            exec('python3 -c "print(\'Hello from Python!\')"', (error, stdout, stderr) => {
                if (error) {
                    console.error('Python script error:', error);
                    reject(error);
                    return;
                }
                if (stderr) {
                    console.error('Python stderr:', stderr);
                }
                console.log('Python output:', stdout.trim());
                resolve();
            });
        }, 1000);
    });
}