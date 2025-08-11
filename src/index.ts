import { Command } from "commander";
import chalk from "chalk";
import figlet from "figlet";
import { GameEngine } from "./game-engine";

const program = new Command();

// ASCII Art title
console.log(
  chalk.cyan(
    figlet.textSync("TS Learn", {
      font: "Standard",
      horizontalLayout: "default",
      verticalLayout: "default",
    }),
  ),
);

console.log(chalk.yellow("🎮 Welcome to TypeScript Basics CLI Game! 🎮\n"));
console.log(
  chalk.white(
    "Learn TypeScript fundamentals through interactive challenges and quizzes.\n",
  ),
);

//TODO: Create ASCII art for the this part

program
  .version("1.0.0")
  .description("An interactive CLI game to learn TypeScript basics")
  .option("-l, --level <number>", "Start from a specific level (1-5)", "1")
  //  .option("-s, --stats", "Show your progress statistics")
  // .option("-r, --reset", "Reset your progress")
  .action(async (options) => {
    const gameEngine = new GameEngine();

    if (options.stats) {
      gameEngine.showStats();
    } else if (options.reset) {
      gameEngine.resetProgress();
    } else {
      const startLevel = parseInt(options.level, 10);
      if (startLevel < 1 || startLevel > 5) {
        console.log(chalk.red("❌ Invalid level! Please choose between 1-5"));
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
