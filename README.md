# CandyCrush

A fully functional CandyCrush web game with comprehensive test coverage.

## Game Features

- **8x8 Grid**: Classic Candy Crush game board
- **Match-3 Gameplay**: Match 3 or more candies in a row (horizontally or vertically)
- **Score System**: Earn 10 points for each matched candy
- **Move Counter**: Complete objectives within 30 moves
- **Automatic Refill**: New candies fall from the top to fill empty spaces
- **Cascading Matches**: Chain reactions when new candies create additional matches

## Files

- `index.html` - Game interface
- `candycrush.js` - Core game logic
- `style.css` - Game styling
- `candycrush.test.js` - Comprehensive test suite
- `package.json` - Project dependencies and scripts

## How to Play

1. Open `index.html` in a web browser
2. Click on a candy to select it
3. Click on an adjacent candy to swap them
4. Match 3 or more candies of the same color to score points
5. Keep matching until you run out of moves!

## Running Tests

### Installation

```bash
npm install
```

### Run Tests

```bash
npm test
```

### Run Tests with Coverage

```bash
npm run test:coverage
```

### Watch Mode (for development)

```bash
npm run test:watch
```

## Test Coverage

The test suite includes **34 comprehensive tests** covering:

### Board Initialization (6 tests)
- Default 8x8 grid creation
- Custom grid dimensions
- Valid candy initialization
- No initial matches
- Initial score and moves

### Random Candy Generation (1 test)
- Random candy generation within valid range

### Match Detection (6 tests)
- Horizontal matches (3+ candies)
- Vertical matches (3+ candies)
- Match of 4+ candies
- No false positives for 2 candies
- Board-wide match detection

### Match Retrieval (2 tests)
- Getting all matched candy positions
- Empty array when no matches exist

### Match Removal (1 test)
- Removing matched candies and updating score

### Candy Swapping (6 tests)
- Adjacent position detection (horizontal/vertical)
- Non-adjacent position detection
- Successful swap when creating a match
- Unsuccessful swap when not creating a match
- Move counter decrement

### Candy Physics (2 tests)
- Gravity/drop mechanics
- Board refill with new candies

### Match Processing (1 test)
- Cascading match removal until board is stable

### Score Calculation (2 tests)
- Points per matched candy (10 points each)
- Score accumulation over multiple matches

### Game State (4 tests)
- Game over detection
- Score getter
- Moves getter  
- Board state getter (returns copy)

### Game Reset (3 tests)
- Score reset to 0
- Moves reset to 30
- Board reinitialization

**Total Code Coverage: 75.52%** (excluding UI event handlers which are browser-specific)

## Test Technology

- **Jest**: JavaScript testing framework
- **Node.js**: Test runtime environment
- Tests are completely independent of the browser DOM

## Game Logic Tested

✅ Board initialization and setup  
✅ Random candy generation  
✅ Match detection (horizontal and vertical)  
✅ Match removal and scoring  
✅ Candy swapping validation  
✅ Gravity and refill mechanics  
✅ Cascading matches  
✅ Score calculation  
✅ Move tracking  
✅ Game over conditions  
✅ Game reset functionality

## Development

The game is built with vanilla JavaScript, HTML, and CSS - no frameworks required! The code is modular and well-documented, making it easy to understand and extend.
