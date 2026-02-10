const CandyCrush = require('./candycrush');

describe('CandyCrush Game', () => {
    let game;

    beforeEach(() => {
        game = new CandyCrush(8, 8);
    });

    describe('Board Initialization', () => {
        test('should create a game with default 8x8 grid', () => {
            expect(game.width).toBe(8);
            expect(game.height).toBe(8);
        });

        test('should create a game with custom dimensions', () => {
            const customGame = new CandyCrush(10, 10);
            expect(customGame.width).toBe(10);
            expect(customGame.height).toBe(10);
        });

        test('should initialize board with valid candies', () => {
            game.initializeBoard();
            const board = game.getBoard();
            
            expect(board.length).toBe(8);
            expect(board[0].length).toBe(8);
            
            // Check all cells have valid candy values
            for (let row = 0; row < 8; row++) {
                for (let col = 0; col < 8; col++) {
                    expect(board[row][col]).toBeGreaterThanOrEqual(0);
                    expect(board[row][col]).toBeLessThan(6);
                }
            }
        });

        test('should initialize with no initial matches', () => {
            game.initializeBoard();
            expect(game.hasMatches()).toBe(false);
        });

        test('should start with score 0', () => {
            expect(game.getScore()).toBe(0);
        });

        test('should start with 30 moves', () => {
            expect(game.getMoves()).toBe(30);
        });
    });

    describe('Random Candy Generation', () => {
        test('should generate random candy between 0 and 5', () => {
            const candies = new Set();
            for (let i = 0; i < 100; i++) {
                const candy = game.getRandomCandy();
                expect(candy).toBeGreaterThanOrEqual(0);
                expect(candy).toBeLessThan(6);
                candies.add(candy);
            }
            // Should have some variety in 100 attempts
            expect(candies.size).toBeGreaterThan(1);
        });
    });

    describe('Match Detection', () => {
        test('should detect horizontal match of 3', () => {
            game.grid = [
                [0, 0, 0, 1, 2, 3, 4, 5],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [2, 3, 4, 5, 0, 1, 2, 3],
                [3, 4, 5, 0, 1, 2, 3, 4],
                [4, 5, 0, 1, 2, 3, 4, 5],
                [5, 0, 1, 2, 3, 4, 5, 0],
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2]
            ];
            expect(game.checkMatchAt(0, 0)).toBe(true);
            expect(game.checkMatchAt(0, 1)).toBe(true);
            expect(game.checkMatchAt(0, 2)).toBe(true);
        });

        test('should detect vertical match of 3', () => {
            game.grid = [
                [0, 1, 2, 3, 4, 5, 0, 1],
                [0, 2, 3, 4, 5, 0, 1, 2],
                [0, 3, 4, 5, 0, 1, 2, 3],
                [1, 4, 5, 0, 1, 2, 3, 4],
                [2, 5, 0, 1, 2, 3, 4, 5],
                [3, 0, 1, 2, 3, 4, 5, 0],
                [4, 1, 2, 3, 4, 5, 0, 1],
                [5, 2, 3, 4, 5, 0, 1, 2]
            ];
            expect(game.checkMatchAt(0, 0)).toBe(true);
            expect(game.checkMatchAt(1, 0)).toBe(true);
            expect(game.checkMatchAt(2, 0)).toBe(true);
        });

        test('should detect horizontal match of 4', () => {
            game.grid = [
                [0, 0, 0, 0, 2, 3, 4, 5],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [2, 3, 4, 5, 0, 1, 2, 3],
                [3, 4, 5, 0, 1, 2, 3, 4],
                [4, 5, 0, 1, 2, 3, 4, 5],
                [5, 0, 1, 2, 3, 4, 5, 0],
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2]
            ];
            expect(game.checkMatchAt(0, 0)).toBe(true);
            expect(game.checkMatchAt(0, 1)).toBe(true);
            expect(game.checkMatchAt(0, 2)).toBe(true);
            expect(game.checkMatchAt(0, 3)).toBe(true);
        });

        test('should not detect match of 2', () => {
            game.grid = [
                [0, 0, 1, 2, 3, 4, 5, 0],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [2, 3, 4, 5, 0, 1, 2, 3],
                [3, 4, 5, 0, 1, 2, 3, 4],
                [4, 5, 0, 1, 2, 3, 4, 5],
                [5, 0, 1, 2, 3, 4, 5, 0],
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2]
            ];
            expect(game.checkMatchAt(0, 0)).toBe(false);
        });

        test('should detect if board has any matches', () => {
            game.grid = [
                [0, 0, 0, 1, 2, 3, 4, 5],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [2, 3, 4, 5, 0, 1, 2, 3],
                [3, 4, 5, 0, 1, 2, 3, 4],
                [4, 5, 0, 1, 2, 3, 4, 5],
                [5, 0, 1, 2, 3, 4, 5, 0],
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2]
            ];
            expect(game.hasMatches()).toBe(true);
        });

        test('should not detect matches when there are none', () => {
            game.grid = [
                [0, 1, 0, 1, 0, 1, 0, 1],
                [1, 0, 1, 0, 1, 0, 1, 0],
                [0, 1, 0, 1, 0, 1, 0, 1],
                [1, 0, 1, 0, 1, 0, 1, 0],
                [0, 1, 0, 1, 0, 1, 0, 1],
                [1, 0, 1, 0, 1, 0, 1, 0],
                [0, 1, 0, 1, 0, 1, 0, 1],
                [1, 0, 1, 0, 1, 0, 1, 0]
            ];
            expect(game.hasMatches()).toBe(false);
        });
    });

    describe('Get Matches', () => {
        test('should return all matched candies', () => {
            game.grid = [
                [0, 0, 0, 1, 2, 3, 4, 5],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [2, 3, 4, 5, 0, 1, 2, 3],
                [3, 4, 5, 0, 1, 2, 3, 4],
                [4, 5, 0, 1, 2, 3, 4, 5],
                [5, 0, 1, 2, 3, 4, 5, 0],
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2]
            ];
            const matches = game.getMatches();
            expect(matches.length).toBe(3);
        });

        test('should return empty array when no matches', () => {
            game.grid = [
                [0, 1, 0, 1, 0, 1, 0, 1],
                [1, 0, 1, 0, 1, 0, 1, 0],
                [0, 1, 0, 1, 0, 1, 0, 1],
                [1, 0, 1, 0, 1, 0, 1, 0],
                [0, 1, 0, 1, 0, 1, 0, 1],
                [1, 0, 1, 0, 1, 0, 1, 0],
                [0, 1, 0, 1, 0, 1, 0, 1],
                [1, 0, 1, 0, 1, 0, 1, 0]
            ];
            const matches = game.getMatches();
            expect(matches.length).toBe(0);
        });
    });

    describe('Remove Matches', () => {
        test('should remove matched candies and update score', () => {
            game.grid = [
                [0, 0, 0, 1, 2, 3, 4, 5],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [2, 3, 4, 5, 0, 1, 2, 3],
                [3, 4, 5, 0, 1, 2, 3, 4],
                [4, 5, 0, 1, 2, 3, 4, 5],
                [5, 0, 1, 2, 3, 4, 5, 0],
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2]
            ];
            const initialScore = game.getScore();
            const removedCount = game.removeMatches();
            
            expect(removedCount).toBe(3);
            expect(game.getScore()).toBe(initialScore + 30);
            expect(game.grid[0][0]).toBe(null);
            expect(game.grid[0][1]).toBe(null);
            expect(game.grid[0][2]).toBe(null);
        });
    });

    describe('Candy Swapping', () => {
        test('should check if two positions are adjacent horizontally', () => {
            expect(game.areAdjacent(0, 0, 0, 1)).toBe(true);
            expect(game.areAdjacent(0, 1, 0, 0)).toBe(true);
        });

        test('should check if two positions are adjacent vertically', () => {
            expect(game.areAdjacent(0, 0, 1, 0)).toBe(true);
            expect(game.areAdjacent(1, 0, 0, 0)).toBe(true);
        });

        test('should not consider diagonal positions as adjacent', () => {
            expect(game.areAdjacent(0, 0, 1, 1)).toBe(false);
        });

        test('should not consider far positions as adjacent', () => {
            expect(game.areAdjacent(0, 0, 0, 2)).toBe(false);
            expect(game.areAdjacent(0, 0, 2, 0)).toBe(false);
        });

        test('should swap adjacent candies if it creates a match', () => {
            // Create a grid where swapping will create a vertical match of 3
            // Column 0: [0, 1, 0, 0, ...] - swap (1,0) with (0,0) to get [1, 0, 0, 0, ...] - match at rows 1,2,3
            game.grid = [
                [0, 1, 2, 3, 4, 5, 1, 1],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [0, 3, 4, 5, 0, 1, 2, 3],
                [0, 4, 5, 0, 1, 2, 3, 4],
                [2, 5, 0, 1, 2, 3, 4, 5],
                [3, 0, 1, 2, 3, 4, 5, 0],
                [4, 1, 2, 3, 4, 5, 0, 1],
                [5, 2, 3, 4, 5, 0, 1, 2]
            ];
            const initialMoves = game.getMoves();
            // Swap (0,0)=0 with (1,0)=1 to get column [1,0,0,0,...] creating match at rows 1,2,3
            const result = game.swapCandies(0, 0, 1, 0);
            
            expect(result).toBe(true);
            expect(game.getMoves()).toBe(initialMoves - 1);
            expect(game.grid[0][0]).toBe(1);
            expect(game.grid[1][0]).toBe(0);
        });

        test('should not swap candies if it does not create a match', () => {
            game.grid = [
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [2, 3, 4, 5, 0, 1, 2, 3],
                [3, 4, 5, 0, 1, 2, 3, 4],
                [4, 5, 0, 1, 2, 3, 4, 5],
                [5, 0, 1, 2, 3, 4, 5, 0],
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2]
            ];
            const initialMoves = game.getMoves();
            const result = game.swapCandies(0, 0, 0, 1);
            
            expect(result).toBe(false);
            expect(game.getMoves()).toBe(initialMoves);
            expect(game.grid[0][0]).toBe(0);
            expect(game.grid[0][1]).toBe(1);
        });

        test('should not swap non-adjacent candies', () => {
            game.grid = [
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [2, 3, 4, 5, 0, 1, 2, 3],
                [3, 4, 5, 0, 1, 2, 3, 4],
                [4, 5, 0, 1, 2, 3, 4, 5],
                [5, 0, 1, 2, 3, 4, 5, 0],
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2]
            ];
            const result = game.swapCandies(0, 0, 0, 2);
            expect(result).toBe(false);
        });
    });

    describe('Drop Candies', () => {
        test('should make candies fall down', () => {
            game.grid = [
                [0, 1, 2, 3, 4, 5, 0, 1],
                [null, 2, 3, 4, 5, 0, 1, 2],
                [null, 3, 4, 5, 0, 1, 2, 3],
                [1, 4, 5, 0, 1, 2, 3, 4],
                [2, 5, 0, 1, 2, 3, 4, 5],
                [3, 0, 1, 2, 3, 4, 5, 0],
                [4, 1, 2, 3, 4, 5, 0, 1],
                [5, 2, 3, 4, 5, 0, 1, 2]
            ];
            game.dropCandies();
            
            // After dropping: column 0 should have candies at bottom and nulls at top
            expect(game.grid[7][0]).toBe(5);
            expect(game.grid[6][0]).toBe(4);
            expect(game.grid[5][0]).toBe(3);
            expect(game.grid[4][0]).toBe(2);
            expect(game.grid[3][0]).toBe(1);
            expect(game.grid[2][0]).toBe(0);
            expect(game.grid[0][0]).toBe(null);
            expect(game.grid[1][0]).toBe(null);
        });
    });

    describe('Refill Board', () => {
        test('should refill empty spaces with new candies', () => {
            game.grid = [
                [null, 1, 2, 3, 4, 5, 0, 1],
                [null, 2, 3, 4, 5, 0, 1, 2],
                [null, 3, 4, 5, 0, 1, 2, 3],
                [1, 4, 5, 0, 1, 2, 3, 4],
                [2, 5, 0, 1, 2, 3, 4, 5],
                [3, 0, 1, 2, 3, 4, 5, 0],
                [4, 1, 2, 3, 4, 5, 0, 1],
                [5, 2, 3, 4, 5, 0, 1, 2]
            ];
            game.refillBoard();
            
            // Check that all cells are filled
            for (let row = 0; row < 8; row++) {
                for (let col = 0; col < 8; col++) {
                    expect(game.grid[row][col]).not.toBe(null);
                    expect(game.grid[row][col]).toBeGreaterThanOrEqual(0);
                    expect(game.grid[row][col]).toBeLessThan(6);
                }
            }
        });
    });

    describe('Process Matches', () => {
        test('should process all matches and refill until no more matches', () => {
            game.grid = [
                [0, 0, 0, 1, 2, 3, 4, 5],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [2, 3, 4, 5, 0, 1, 2, 3],
                [3, 4, 5, 0, 1, 2, 3, 4],
                [4, 5, 0, 1, 2, 3, 4, 5],
                [5, 0, 1, 2, 3, 4, 5, 0],
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2]
            ];
            const matchCount = game.processMatches();
            
            expect(matchCount).toBeGreaterThan(0);
            expect(game.hasMatches()).toBe(false);
            
            // Check that all cells are filled
            for (let row = 0; row < 8; row++) {
                for (let col = 0; col < 8; col++) {
                    expect(game.grid[row][col]).not.toBe(null);
                }
            }
        });
    });

    describe('Score Calculation', () => {
        test('should increase score by 10 points per matched candy', () => {
            game.grid = [
                [0, 0, 0, 1, 2, 3, 4, 5],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [2, 3, 4, 5, 0, 1, 2, 3],
                [3, 4, 5, 0, 1, 2, 3, 4],
                [4, 5, 0, 1, 2, 3, 4, 5],
                [5, 0, 1, 2, 3, 4, 5, 0],
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2]
            ];
            const initialScore = game.getScore();
            game.removeMatches(); // 3 matches
            
            expect(game.getScore()).toBe(initialScore + 30);
        });

        test('should accumulate score over multiple matches', () => {
            game.score = 0;
            game.grid = [
                [0, 0, 0, 1, 2, 3, 4, 5],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [2, 3, 4, 5, 0, 1, 2, 3],
                [3, 4, 5, 0, 1, 2, 3, 4],
                [4, 5, 0, 1, 2, 3, 4, 5],
                [5, 0, 1, 2, 3, 4, 5, 0],
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2]
            ];
            game.removeMatches();
            const firstScore = game.getScore();
            
            game.grid = [
                [1, 1, 1, 1, 2, 3, 4, 5],
                [1, 2, 3, 4, 5, 0, 1, 2],
                [2, 3, 4, 5, 0, 1, 2, 3],
                [3, 4, 5, 0, 1, 2, 3, 4],
                [4, 5, 0, 1, 2, 3, 4, 5],
                [5, 0, 1, 2, 3, 4, 5, 0],
                [0, 1, 2, 3, 4, 5, 0, 1],
                [1, 2, 3, 4, 5, 0, 1, 2]
            ];
            game.removeMatches();
            const secondScore = game.getScore();
            
            expect(secondScore).toBeGreaterThan(firstScore);
        });
    });

    describe('Game Over', () => {
        test('should return false when moves remain', () => {
            game.moves = 5;
            expect(game.isGameOver()).toBe(false);
        });

        test('should return true when no moves remain', () => {
            game.moves = 0;
            expect(game.isGameOver()).toBe(true);
        });
    });

    describe('Game Reset', () => {
        test('should reset score to 0', () => {
            game.score = 100;
            game.reset();
            expect(game.getScore()).toBe(0);
        });

        test('should reset moves to 30', () => {
            game.moves = 0;
            game.reset();
            expect(game.getMoves()).toBe(30);
        });

        test('should reinitialize the board', () => {
            game.reset();
            const board = game.getBoard();
            
            expect(board.length).toBe(8);
            expect(board[0].length).toBe(8);
            expect(game.hasMatches()).toBe(false);
        });
    });

    describe('Get Board', () => {
        test('should return a copy of the board', () => {
            game.initializeBoard();
            const board = game.getBoard();
            
            // Modify the returned board
            board[0][0] = 999;
            
            // Original board should not be modified
            expect(game.grid[0][0]).not.toBe(999);
        });
    });
});
