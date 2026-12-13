interface TestConfig {
    baseUrl: string;
    timeoutMs: number;
    headlessMode: boolean;
    apiKey?: string;
}

const trainingConfig: TestConfig = {
    baseUrl: 'https://banking.example.test',
    timeoutMs: 8000,
    headlessMode: true
};

console.log(`Base URL: ${trainingConfig.baseUrl}`);
console.log(`Timeout: ${trainingConfig.timeoutMs}ms`);

if (!trainingConfig.baseUrl || trainingConfig.timeoutMs <= 0) {
    console.log('Configuration is invalid.');
} else if (trainingConfig.headlessMode && trainingConfig.timeoutMs > 5000) {
    console.log('Selected profile: long-headless.');
} else {
    console.log('Selected profile: quick.');
}

// Uncomment to see the TypeScript error for the missing required properties.
// const invalidConfig: TestConfig = { baseUrl: 'https://banking.example.test' };
