async function withTimeout(fn, timeout) {
    let api = fn();

    let timeoutPromise = new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error("Operation timed out"));
        }, timeout);
    });

    return Promise.race([api, timeoutPromise]);
}
