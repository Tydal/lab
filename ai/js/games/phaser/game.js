// Import Phaser 4 from CDN
import { Game, Scene, WebGLRenderer } from 'https://cdn.jsdelivr.net/npm/phaser@4.0.0-beta.3/dist/phaser.esm.js';

class MainScene extends Scene {
    constructor() {
        super({ key: 'MainScene' });
    }

    preload() {
        // Load assets here
        console.log('Preloading assets...');
    }

    create() {
        // Create game objects here
        console.log('Creating game scene...');

        // Add a simple text
        const text = this.add.text(400, 300, 'Phaser 4 Starter Project', {
            fontSize: '32px',
            color: '#ffffff',
            fontFamily: 'Arial'
        });
        text.setOrigin(0.5);

        // Add instructions
        const instructions = this.add.text(400, 350, 'Click to start building your game!', {
            fontSize: '16px',
            color: '#cccccc',
            fontFamily: 'Arial'
        });
        instructions.setOrigin(0.5);

        // Add interactivity
        this.input.on('pointerdown', () => {
            console.log('Game clicked!');
            text.setColor('#00ff00');
        });
    }

    update(time, delta) {
        // Game loop - update logic here
    }
}

// Game configuration
const config = {
    type: WebGLRenderer,
    width: 800,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#2d2d2d',
    scene: [MainScene],
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    }
};

// Create the game instance
const game = new Game(config);

console.log('Phaser 4 game initialized!');
