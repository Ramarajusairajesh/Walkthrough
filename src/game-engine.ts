import chalk from "chalk";
import inquirer from "inquirer";
import fs from "fs";
import path from "path";

interface GameProgress {
  currentLevel: number;
  completedLevels: number[];
  totalScore: number;
  achievements: string[];
}

interface Question {
  id: string;
  question: string;
  type: "multiple-choice" | "code-complete" | "true-false";
  options?: string[];
  correctAnswer: string | number | boolean;
  explanation: string;
  points: number;
}

interface Level {
  id: number;
  title: string;
  description: string;
  concepts: string[];
  questions: Question[];
  codeChallenge?: {
    description: string;
    template: string;
    solution: string;
    testCases: { input: any; expected: any }[];
  };
}

export class GameEngine {
  private progressFile = path.join(process.cwd(), ".ts-learning-progress.json");
  private progress: GameProgress;

  constructor() {
    this.progress = this.loadProgress();
  }

  private loadProgress(): GameProgress {
    try {
      if (fs.existsSync(this.progressFile)) {
        const data = fs.readFileSync(this.progressFile, "utf-8");
        return JSON.parse(data);
      }
    } catch (error) {
      console.log(
        chalk.yellow("⚠️  Could not load progress file, starting fresh."),
      );
    }

    return {
      currentLevel: 1,
      completedLevels: [],
      totalScore: 0,
      achievements: [],
    };
  }

  private saveProgress(): void {
    try {
      fs.writeFileSync(
        this.progressFile,
        JSON.stringify(this.progress, null, 2),
      );
    } catch (error) {
      console.log(chalk.red("❌ Could not save progress"));
    }
  }
  // TODO : Fix the this part (Showstats isn't fully completed)
  public showStats(): void {
    console.log(chalk.blue("📊 Your TypeScript Learning Stats:\n"));
    console.log(chalk.white(`Current Level: ${this.progress.currentLevel}`));
    console.log(
      chalk.white(
        `Completed Levels: ${this.progress.completedLevels.length}/5`,
      ),
    );
    console.log(chalk.white(`Total Score: ${this.progress.totalScore} points`));
    console.log(
      chalk.white(`Achievements: ${this.progress.achievements.length}\n`),
    );

    if (this.progress.achievements.length > 0) {
      console.log(chalk.yellow("🏆 Achievements:"));
      this.progress.achievements.forEach((achievement) => {
        console.log(chalk.green(`  ✓ ${achievement}`));
      });
    }
  }

  public resetProgress(): void {
    this.progress = {
      currentLevel: 1,
      completedLevels: [],
      totalScore: 0,
      achievements: [],
    };
    this.saveProgress();
    console.log(chalk.green("✅ Progress reset successfully!"));
  }

  public async startGame(startLevel: number = 1): Promise<void> {
    console.log(chalk.blue("🚀 Starting TypeScript Learning Adventure!\n"));

    const levels = this.getLevels();

    for (let i = startLevel - 1; i < levels.length; i++) {
      const level = levels[i];
      console.log(chalk.magenta(`\n${"=".repeat(50)}`));
      console.log(chalk.magenta(`Level ${level.id}: ${level.title}`));
      console.log(chalk.magenta(`${"=".repeat(50)}\n`));

      console.log(chalk.white(level.description));
      console.log(
        chalk.cyan(
          `\n📚 Concepts you'll learn: ${level.concepts.join(", ")}\n`,
        ),
      );

      const { continue: shouldContinue } = await inquirer.prompt([
        {
          type: "confirm",
          name: "continue",
          message: "Ready to start this level?",
          default: true,
        },
      ]);

      if (!shouldContinue) {
        console.log(chalk.yellow("👋 See you next time!"));
        return;
      }

      const levelScore = await this.playLevel(level);
      this.progress.totalScore += levelScore;

      if (!this.progress.completedLevels.includes(level.id)) {
        this.progress.completedLevels.push(level.id);
        this.progress.currentLevel = Math.max(
          this.progress.currentLevel,
          level.id + 1,
        );
      }

      this.saveProgress();
      this.checkAchievements(level, levelScore);
    }

    console.log(chalk.green("\n🎉 Congratulations! You completed all levels!"));
    console.log(
      chalk.yellow(`Final Score: ${this.progress.totalScore} points`),
    );
  }

  private async playLevel(level: Level): Promise<number> {
    let levelScore = 0;

    // Play questions
    for (const question of level.questions) {
      console.log(chalk.blue(`\n❓ ${question.question}\n`));

      let userAnswer: any;

      if (question.type === "multiple-choice") {
        const { answer } = await inquirer.prompt([
          {
            type: "list",
            name: "answer",
            message: "Choose your answer:",
            choices: question.options!,
          },
        ]);
        userAnswer = question.options!.indexOf(answer);
      } else if (question.type === "true-false") {
        const { answer } = await inquirer.prompt([
          {
            type: "confirm",
            name: "answer",
            message: "True or False?",
          },
        ]);
        userAnswer = answer;
      } else if (question.type === "code-complete") {
        const { answer } = await inquirer.prompt([
          {
            type: "input",
            name: "answer",
            message: "Complete the code:",
          },
        ]);
        userAnswer = answer.trim();
      }

      // Check answer
      const isCorrect = this.checkAnswer(question, userAnswer);

      if (isCorrect) {
        console.log(chalk.green("✅ Correct! +" + question.points + " points"));
        levelScore += question.points;
      } else {
        console.log(chalk.red("❌ Incorrect."));
      }

      console.log(chalk.cyan(`\n💡 Explanation: ${question.explanation}\n`));

      // Pause between questions
      await this.pause();
    }

    // Code challenge (if available)
    if (level.codeChallenge) {
      console.log(chalk.yellow("\n🏗️  Code Challenge Time!\n"));
      console.log(chalk.white(level.codeChallenge.description));
      console.log(chalk.gray("\nTemplate:"));
      console.log(chalk.gray(level.codeChallenge.template));

      const { code } = await inquirer.prompt([
        {
          type: "editor",
          name: "code",
          message: "Write your TypeScript code:",
          default: level.codeChallenge.template,
        },
      ]);

      // Simple code evaluation (in a real app, you'd want to sandbox this)
      if (code.includes(level.codeChallenge.solution)) {
        console.log(chalk.green("🎯 Code challenge completed! +50 points"));
        levelScore += 50;
      } else {
        console.log(
          chalk.yellow("🤔 Not quite right, but good effort! +10 points"),
        );
        console.log(chalk.cyan(`Hint: ${level.codeChallenge.solution}`));
        levelScore += 10;
      }
    }

    console.log(
      chalk.green(`\n✨ Level completed! You earned ${levelScore} points.\n`),
    );
    return levelScore;
  }

  private checkAnswer(question: Question, userAnswer: any): boolean {
    if (question.type === "multiple-choice") {
      return userAnswer === question.correctAnswer;
    } else if (question.type === "true-false") {
      return userAnswer === question.correctAnswer;
    } else if (question.type === "code-complete") {
      return userAnswer
        .toLowerCase()
        .includes(question.correctAnswer.toString().toLowerCase());
    }
    return false;
  }

  private async pause(): Promise<void> {
    await inquirer.prompt([
      {
        type: "input",
        name: "continue",
        message: "Press Enter to continue...",
      },
    ]);
  }

  private checkAchievements(level: Level, score: number): void {
    const achievements: string[] = [];

    if (
      score ===
      level.questions.length * 10 + (level.codeChallenge ? 50 : 0)
    ) {
      achievements.push(`Perfect Level ${level.id}!`);
    }

    if (this.progress.completedLevels.length === 1) {
      achievements.push("First Steps in TypeScript");
    }

    if (this.progress.completedLevels.length === 5) {
      achievements.push("TypeScript Master");
    }

    if (this.progress.totalScore >= 500) {
      achievements.push("High Scorer");
    }

    achievements.forEach((achievement) => {
      if (!this.progress.achievements.includes(achievement)) {
        this.progress.achievements.push(achievement);
        console.log(chalk.yellow(`\n🏆 Achievement Unlocked: ${achievement}!`));
      }
    });
  }

  private getLevels(): Level[] {
    return [
      {
        id: 1,
        title: "TypeScript Fundamentals",
        description:
          "Learn the basics of TypeScript, including what it is and why it's useful.",
        concepts: ["What is TypeScript", "Type annotations", "Basic types"],
        questions: [
          {
            id: "ts-1-1",
            question: "What is TypeScript?",
            type: "multiple-choice",
            options: [
              "A superset of JavaScript that adds static typing",
              "A completely different language from JavaScript",
              "A JavaScript framework for building UIs",
              "A database query language",
            ],
            correctAnswer: 0,
            explanation:
              "TypeScript is a superset of JavaScript that adds optional static typing and other features.",
            points: 10,
          },
          {
            id: "ts-1-2",
            question:
              "TypeScript code must be compiled to JavaScript before it can run.",
            type: "true-false",
            correctAnswer: true,
            explanation:
              "TypeScript is transpiled (compiled) to JavaScript since browsers and Node.js only understand JavaScript.",
            points: 10,
          },
          {
            id: "ts-1-3",
            question: "Complete this type annotation: let age: _____ = 25;",
            type: "code-complete",
            correctAnswer: "number",
            explanation:
              "The 'number' type is used for all numeric values in TypeScript.",
            points: 10,
          },
        ],
        codeChallenge: {
          description:
            "Create a function that takes a name (string) and age (number) and returns a greeting.",
          template:
            '// Define a function called greet\nfunction greet(name: string, age: number): string {\n  // Your code here\n  return "";\n}',
          solution: "return `Hello, ${name}! You are ${age} years old.`;",
          testCases: [],
        },
      },
      {
        id: 2,
        title: "Working with Types",
        description:
          "Explore TypeScript's type system including union types, interfaces, and type aliases.",
        concepts: [
          "Union types",
          "Interfaces",
          "Type aliases",
          "Optional properties",
        ],
        questions: [
          {
            id: "ts-2-1",
            question:
              "Which syntax creates a union type that can be either string or number?",
            type: "multiple-choice",
            options: [
              "string & number",
              "string | number",
              "string + number",
              "string || number",
            ],
            correctAnswer: 1,
            explanation:
              "The pipe symbol (|) is used to create union types in TypeScript.",
            points: 10,
          },
          {
            id: "ts-2-2",
            question:
              "Interfaces in TypeScript can only define object structures.",
            type: "true-false",
            correctAnswer: false,
            explanation:
              "While interfaces are commonly used for objects, they can also define function signatures, array types, and more.",
            points: 10,
          },
          {
            id: "ts-2-3",
            question: "How do you make a property optional in an interface?",
            type: "code-complete",
            correctAnswer: "?",
            explanation:
              "The question mark (?) after a property name makes it optional: 'name?: string'",
            points: 10,
          },
        ],
        codeChallenge: {
          description:
            "Create an interface for a User with required name and optional email properties.",
          template:
            "// Define a User interface\ninterface User {\n  // Your properties here\n}",
          solution: "name: string;\n  email?: string;",
          testCases: [],
        },
      },
      {
        id: 3,
        title: "Functions and Classes",
        description:
          "Learn about TypeScript functions, arrow functions, and class-based programming.",
        concepts: [
          "Function types",
          "Arrow functions",
          "Classes",
          "Access modifiers",
        ],
        questions: [
          {
            id: "ts-3-1",
            question:
              "What access modifier makes a class property accessible only within the class?",
            type: "multiple-choice",
            options: ["public", "protected", "private", "readonly"],
            correctAnswer: 2,
            explanation:
              "The 'private' modifier restricts access to the class itself.",
            points: 10,
          },
          {
            id: "ts-3-2",
            question:
              "Arrow functions can have type annotations for parameters and return types.",
            type: "true-false",
            correctAnswer: true,
            explanation:
              "Arrow functions support the same type annotations as regular functions.",
            points: 10,
          },
          {
            id: "ts-3-3",
            question:
              "Complete: const add = (a: number, b: number): _____ => a + b;",
            type: "code-complete",
            correctAnswer: "number",
            explanation:
              "Since we're adding two numbers, the return type should be 'number'.",
            points: 10,
          },
        ],
      },
      {
        id: 4,
        title: "Advanced Types",
        description:
          "Explore generics, mapped types, and utility types in TypeScript.",
        concepts: [
          "Generics",
          "Utility types",
          "Conditional types",
          "Mapped types",
        ],
        questions: [
          {
            id: "ts-4-1",
            question: "What symbol is used to define generic type parameters?",
            type: "multiple-choice",
            options: ["<T>", "[T]", "(T)", "{T}"],
            correctAnswer: 0,
            explanation:
              "Angle brackets <T> are used to define generic type parameters.",
            points: 10,
          },
          {
            id: "ts-4-2",
            question:
              "The Partial<T> utility type makes all properties of T required.",
            type: "true-false",
            correctAnswer: false,
            explanation:
              "Partial<T> makes all properties optional, not required. Required<T> makes them required.",
            points: 10,
          },
          {
            id: "ts-4-3",
            question:
              "Complete: function identity<T>(arg: T): _____ { return arg; }",
            type: "code-complete",
            correctAnswer: "T",
            explanation:
              "The function returns the same type T that was passed in.",
            points: 10,
          },
        ],
      },
      {
        id: 5,
        title: "Real-World TypeScript",
        description:
          "Apply TypeScript in practical scenarios including modules, decorators, and tooling.",
        concepts: [
          "Modules",
          "Decorators",
          "tsconfig.json",
          "Type declarations",
        ],
        questions: [
          {
            id: "ts-5-1",
            question: "What file configures TypeScript compiler options?",
            type: "multiple-choice",
            options: [
              "package.json",
              "tsconfig.json",
              "typescript.json",
              "config.ts",
            ],
            correctAnswer: 1,
            explanation:
              "tsconfig.json is the configuration file for the TypeScript compiler.",
            points: 10,
          },
          {
            id: "ts-5-2",
            question:
              "TypeScript can automatically generate type declarations (.d.ts files).",
            type: "true-false",
            correctAnswer: true,
            explanation:
              "The TypeScript compiler can generate declaration files when the 'declaration' option is enabled.",
            points: 10,
          },
          {
            id: "ts-5-3",
            question:
              "What keyword is used to import types only (not runtime values)?",
            type: "code-complete",
            correctAnswer: "type",
            explanation:
              "Use 'import type' for type-only imports: 'import type { MyType } from \"./types\";",
            points: 10,
          },
          // TODO: : Add more levels and question for future
        ],
      },
    ];
  }
}
