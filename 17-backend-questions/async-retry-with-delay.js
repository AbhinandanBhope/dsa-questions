async function retry(fn, retries, delay) {
    for (let i = 0; i <= retries; i++) {
        try {
            return await fn();
        } catch (error) {
            let lastError = error;

            if (i === retries) {
                throw lastError;
            }

            await new Promise((resolve) => {
                setTimeout(resolve, delay);
            });
        }
    }
}
