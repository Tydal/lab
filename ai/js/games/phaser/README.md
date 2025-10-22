# Phaser 4 Starter Project

A simple starter template for building games with Phaser 4.

## Features

- Phaser 4 (Beta)
- ES6 Modules
- Basic game scene setup
- Ready for development
- Netlify deployment ready

## Getting Started

### Quick Start (No Installation)

Simply open `index.html` in a modern web browser that supports ES modules.

### Using a Development Server

#### Option 1: Using http-server

```bash
npm install
npm run serve
```

#### Option 2: Using Vite

```bash
npm install
npm run dev
```

## Project Structure

```
phaser/
├── index.html          # Main HTML file
├── game.js            # Main game code with scene setup
├── package.json       # NPM configuration
├── netlify.toml       # Netlify deployment configuration
└── README.md          # This file
```

## Development

The main game logic is in `game.js`. The project includes:

- **MainScene**: The main game scene with basic text and interactivity
- **Game Config**: Configuration for the game instance
- **Physics**: Arcade physics enabled and ready to use

### Customization

1. Modify the `MainScene` class in `game.js` to add your game logic
2. Add more scenes by creating new Scene classes
3. Load assets in the `preload()` method
4. Create game objects in the `create()` method
5. Update game state in the `update()` method

## Deployment

### Netlify

This project is ready to deploy to Netlify:

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. Connect your repository to Netlify
3. Netlify will automatically detect the configuration and deploy

Or use the Netlify CLI:

```bash
npm install -g netlify-cli
netlify deploy
```

## Resources

- [Phaser 4 Documentation](https://phaser.io/phaser4)
- [Phaser Examples](https://labs.phaser.io/)
- [Phaser Discord Community](https://discord.gg/phaser)

## License

MIT
