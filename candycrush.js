class CandyCrush {
    constructor(width = 8, height = 8) {
        this.width = width;
        this.height = height;
        this.grid = [];
        this.score = 0;
        this.moves = 30;
        this.candyColors = 6;
        this.selectedCandy = null;
    }

    /**
     * Initialize the game board with random candies
     */
    initializeBoard() {
        this.grid = [];
        for (let row = 0; row < this.height; row++) {
            this.grid[row] = [];
            for (let col = 0; col < this.width; col++) {
                this.grid[row][col] = this.getRandomCandy();
            }
        }
        // Remove any initial matches without counting score
        const originalScore = this.score;
        while (this.hasMatches()) {
            this.removeMatches();
            this.refillBoard();
        }
        this.score = originalScore;
    }

    /**
     * Get a random candy color
     */
    getRandomCandy() {
        return Math.floor(Math.random() * this.candyColors);
    }

    /**
     * Check if there are any matches on the board
     */
    hasMatches() {
        for (let row = 0; row < this.height; row++) {
            for (let col = 0; col < this.width; col++) {
                if (this.checkMatchAt(row, col)) {
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * Check for matches at a specific position
     */
    checkMatchAt(row, col) {
        const candy = this.grid[row][col];
        if (candy === null) return false;

        // Check horizontal match
        let horizontalCount = 1;
        // Check left
        let c = col - 1;
        while (c >= 0 && this.grid[row][c] === candy) {
            horizontalCount++;
            c--;
        }
        // Check right
        c = col + 1;
        while (c < this.width && this.grid[row][c] === candy) {
            horizontalCount++;
            c++;
        }

        if (horizontalCount >= 3) return true;

        // Check vertical match
        let verticalCount = 1;
        // Check up
        let r = row - 1;
        while (r >= 0 && this.grid[r][col] === candy) {
            verticalCount++;
            r--;
        }
        // Check down
        r = row + 1;
        while (r < this.height && this.grid[r][col] === candy) {
            verticalCount++;
            r++;
        }

        return verticalCount >= 3;
    }

    /**
     * Get all matched candies
     */
    getMatches() {
        const matches = [];
        const marked = Array(this.height).fill(null).map(() => Array(this.width).fill(false));

        for (let row = 0; row < this.height; row++) {
            for (let col = 0; col < this.width; col++) {
                if (marked[row][col] || this.grid[row][col] === null) continue;

                const candy = this.grid[row][col];
                const horizontalMatches = [[row, col]];
                const verticalMatches = [[row, col]];

                // Check horizontal
                let c = col - 1;
                while (c >= 0 && this.grid[row][c] === candy) {
                    horizontalMatches.push([row, c]);
                    c--;
                }
                c = col + 1;
                while (c < this.width && this.grid[row][c] === candy) {
                    horizontalMatches.push([row, c]);
                    c++;
                }

                // Check vertical
                let r = row - 1;
                while (r >= 0 && this.grid[r][col] === candy) {
                    verticalMatches.push([r, col]);
                    r--;
                }
                r = row + 1;
                while (r < this.height && this.grid[r][col] === candy) {
                    verticalMatches.push([r, col]);
                    r++;
                }

                // Add matches if they are 3 or more
                if (horizontalMatches.length >= 3) {
                    horizontalMatches.forEach(([r, c]) => {
                        if (!marked[r][c]) {
                            matches.push([r, c]);
                            marked[r][c] = true;
                        }
                    });
                }
                if (verticalMatches.length >= 3) {
                    verticalMatches.forEach(([r, c]) => {
                        if (!marked[r][c]) {
                            matches.push([r, c]);
                            marked[r][c] = true;
                        }
                    });
                }
            }
        }

        return matches;
    }

    /**
     * Remove matched candies from the board
     */
    removeMatches() {
        const matches = this.getMatches();
        matches.forEach(([row, col]) => {
            this.grid[row][col] = null;
        });
        this.score += matches.length * 10;
        return matches.length;
    }

    /**
     * Make candies fall down to fill empty spaces
     */
    dropCandies() {
        for (let col = 0; col < this.width; col++) {
            let emptyRow = this.height - 1;
            for (let row = this.height - 1; row >= 0; row--) {
                if (this.grid[row][col] !== null) {
                    if (row !== emptyRow) {
                        this.grid[emptyRow][col] = this.grid[row][col];
                        this.grid[row][col] = null;
                    }
                    emptyRow--;
                }
            }
        }
    }

    /**
     * Refill the board with new candies
     */
    refillBoard() {
        this.dropCandies();
        for (let row = 0; row < this.height; row++) {
            for (let col = 0; col < this.width; col++) {
                if (this.grid[row][col] === null) {
                    this.grid[row][col] = this.getRandomCandy();
                }
            }
        }
    }

    /**
     * Check if two positions are adjacent
     */
    areAdjacent(row1, col1, row2, col2) {
        const rowDiff = Math.abs(row1 - row2);
        const colDiff = Math.abs(col1 - col2);
        return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
    }

    /**
     * Swap two candies
     */
    swapCandies(row1, col1, row2, col2) {
        if (!this.areAdjacent(row1, col1, row2, col2)) {
            return false;
        }

        // Swap
        const temp = this.grid[row1][col1];
        this.grid[row1][col1] = this.grid[row2][col2];
        this.grid[row2][col2] = temp;

        // Check if the swap creates matches
        const hasMatch = this.checkMatchAt(row1, col1) || this.checkMatchAt(row2, col2);

        if (!hasMatch) {
            // Swap back if no match
            const temp = this.grid[row1][col1];
            this.grid[row1][col1] = this.grid[row2][col2];
            this.grid[row2][col2] = temp;
            return false;
        }

        this.moves--;
        return true;
    }

    /**
     * Process matches and refill the board until no more matches
     */
    processMatches() {
        let totalMatches = 0;
        while (this.hasMatches()) {
            const matchCount = this.removeMatches();
            totalMatches += matchCount;
            this.refillBoard();
        }
        return totalMatches;
    }

    /**
     * Check if the game is over
     */
    isGameOver() {
        return this.moves <= 0;
    }

    /**
     * Get the current state of the board
     */
    getBoard() {
        return this.grid.map(row => [...row]);
    }

    /**
     * Get the score
     */
    getScore() {
        return this.score;
    }

    /**
     * Get remaining moves
     */
    getMoves() {
        return this.moves;
    }

    /**
     * Reset the game
     */
    reset() {
        this.selectedCandy = null;
        this.score = 0;
        this.moves = 30;
        this.initializeBoard();
    }
}

// UI Controller
if (typeof document !== 'undefined') {
    const game = new CandyCrush();
    const gridElement = document.getElementById('grid');
    const scoreElement = document.getElementById('score');
    const movesElement = document.getElementById('moves');
    const restartButton = document.getElementById('restart');

    let selectedCell = null;

    function renderBoard() {
        gridElement.innerHTML = '';
        const board = game.getBoard();
        
        board.forEach((row, rowIndex) => {
            row.forEach((candy, colIndex) => {
                const candyElement = document.createElement('div');
                candyElement.className = `candy candy-${candy}`;
                candyElement.dataset.row = rowIndex;
                candyElement.dataset.col = colIndex;
                
                candyElement.addEventListener('click', () => handleCandyClick(rowIndex, colIndex));
                
                gridElement.appendChild(candyElement);
            });
        });

        scoreElement.textContent = game.getScore();
        movesElement.textContent = game.getMoves();
    }

    function handleCandyClick(row, col) {
        if (game.isGameOver()) {
            alert('Game Over! Your score: ' + game.getScore());
            return;
        }

        const clickedCell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);

        if (selectedCell === null) {
            selectedCell = { row, col };
            clickedCell.classList.add('selected');
        } else {
            const prevRow = selectedCell.row;
            const prevCol = selectedCell.col;
            
            // Remove selection
            document.querySelectorAll('.candy').forEach(el => el.classList.remove('selected'));
            
            if (game.swapCandies(prevRow, prevCol, row, col)) {
                renderBoard();
                setTimeout(() => {
                    game.processMatches();
                    renderBoard();
                    
                    if (game.isGameOver()) {
                        setTimeout(() => {
                            alert('Game Over! Your final score: ' + game.getScore());
                        }, 500);
                    }
                }, 300);
            } else {
                renderBoard();
            }
            
            selectedCell = null;
        }
    }

    restartButton.addEventListener('click', () => {
        game.reset();
        selectedCell = null;
        renderBoard();
    });

    // Initialize game
    game.initializeBoard();
    renderBoard();
}

// Export for Node.js (for testing)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CandyCrush;
}
