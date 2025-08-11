export declare class GameEngine {
    private progressFile;
    private progress;
    constructor();
    private loadProgress;
    private saveProgress;
    showStats(): void;
    resetProgress(): void;
    startGame(startLevel?: number): Promise<void>;
    private playLevel;
    private checkAnswer;
    private pause;
    private checkAchievements;
    private getLevels;
}
//# sourceMappingURL=game-engine.d.ts.map