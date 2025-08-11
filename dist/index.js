"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const figlet_1 = __importDefault(require("figlet"));
const game_engine_1 = require("./game-engine");
const program = new commander_1.Command();
// ASCII Art title
console.log(chalk_1.default.cyan(figlet_1.default.textSync("TS Learn", {
    font: "Standard",
    horizontalLayout: "default",
    verticalLayout: "default",
})));
console.log(chalk_1.default.yellow("🎮 Welcome to TypeScript Basics CLI Game! 🎮\n"));
console.log(chalk_1.default.white("Learn TypeScript fundamentals through interactive challenges and quizzes.\n"));
//TODO: Create ASCII art for the this part
program
    .version("1.0.0")
    .description("An interactive CLI game to learn TypeScript basics")
    .option("-l, --level <number>", "Start from a specific level (1-5)", "1")
    .option("-s, --stats", "Show your progress statistics")
    .option("-r, --reset", "Reset your progress")
    .action(async (options) => {
    const gameEngine = new game_engine_1.GameEngine();
    if (options.stats) {
        gameEngine.showStats();
    }
    else if (options.reset) {
        gameEngine.resetProgress();
    }
    else {
        const startLevel = parseInt(options.level, 10);
        if (startLevel < 1 || startLevel > 5) {
            console.log(chalk_1.default.red("❌ Invalid level! Please choose between 1-5"));
            return;
        }
        await gameEngine.startGame(startLevel);
    }
});
program.parse(process.argv);
// Show help if no arguments provided
if (!process.argv.slice(2).length) {
    program.help();
}
//# sourceMappingURL=index.js.map