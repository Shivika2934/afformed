const log = require('./loggingMiddleware');

(async () => {
    const result = await log(
        "backend",     // stack
        "error",       // level
        "handler",     // package
        "received string, expected bool"  // message
    );
    console.log('Logging API response:', result);
})();
