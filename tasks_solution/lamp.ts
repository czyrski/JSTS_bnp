class Lamp {
    color: string;
    on: boolean;

    constructor(color: string) {
        this.color = color;
        this.on = false;
    }

    toggleSwitch(): void {
        this.on = !this.on;
    }

    getState(): string {
        return this.on ? 'The lamp is on.' : 'The lamp is off.';
    }
}

const lamp = new Lamp('blue');
console.log(lamp.color);
console.log(lamp.getState());
lamp.toggleSwitch();
console.log(lamp.getState());
lamp.toggleSwitch();
console.log(lamp.getState());
