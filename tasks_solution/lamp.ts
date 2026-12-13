class TestCard {
    cardAlias: string;
    isActive: boolean;

    constructor(cardAlias: string) {
        this.cardAlias = cardAlias;
        this.isActive = false;
    }

    toggleActivation(): void {
        this.isActive = !this.isActive;
    }

    getStatus(): string {
        return this.isActive ? 'The card is active.' : 'The card is inactive.';
    }
}

const testCard = new TestCard('training-card-01');
console.log(testCard.getStatus());
testCard.toggleActivation();
console.log(testCard.getStatus());
testCard.toggleActivation();
console.log(testCard.getStatus());
