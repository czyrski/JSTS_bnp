function simulateClick(selector: string): void {
    if (selector === '#missing-confirm-button') {
        throw new Error('Element with selector ' + selector + ' was not found.');
    }
    console.log('Element clicked successfully: ' + selector);
}

const TARGET_SELECTOR: string = '#missing-confirm-button';
let expectedErrorObserved: boolean = false;

try {
    simulateClick(TARGET_SELECTOR);
} catch (error: unknown) {
    if (error instanceof Error && error.message.includes(TARGET_SELECTOR)) {
        console.error(error.message);
        expectedErrorObserved = true;
    } else {
        throw error;
    }
} finally {
    console.log('Action finished. Continuing test execution.');
}

if (expectedErrorObserved) {
    console.log('PASS: expected error was observed.');
} else {
    throw new Error('Expected an error for selector ' + TARGET_SELECTOR + ', but none was observed.');
}
