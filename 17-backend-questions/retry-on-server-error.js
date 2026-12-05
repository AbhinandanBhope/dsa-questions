async function checkError(fn) {
    for (let i = 0; i <= 3; i++) {
        try {
            return await fn();
        } catch (error) {
            const status = error.response?.status;

            if (status < 500 || !status) {
                throw error;
            }

            if (i === 3) {
                throw error;
            }
        }
    }
}
