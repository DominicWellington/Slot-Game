// 1.Deposit some money
// 2. Determine the number  of lines to bet on
// 3. Collect the bet amount
// 4. spin the slot
// 5. Check if the user won
// 6. if yes pay them their winnings or else take their bet
// 7.Play again



const prompt = require("prompt-sync")();
// definition of varibles
const ROWS = 3;
const COLS = 3;

const SYMBOLS_COUNT = {
  A: 2,
  B: 4,
  C: 6,
  D: 8,
};
const SYMBOLS_VALUE = {
  A: 5,
  B: 4,
  C: 3,
  D: 2,
};

// Asking for input from the user

const deposit = () => {
  while (true) {
    const depositAmount = prompt("Enter your amount: ");
    const numberDepositAmount = parseFloat(depositAmount);

    // checking for vaild number
    if (isNaN(numberDepositAmount) || numberDepositAmount <= 0) {
      console.log("Invaild deposit amount, Try again.");
    } else {
      return numberDepositAmount;
    }
  }
};

// 2. Determine the number  of lines to bet on
const getNumberOfLines = () => {
  while (true) {
    const lines = prompt("Enter the number of lines to bet on (1-3): ");
    const numberOfLines = parseFloat(lines);

    // checking for vaild of lines
    if (isNaN(numberOfLines) || numberOfLines <= 0 || numberOfLines > 3) {
      console.log("Invaild number Of lines, Try again.");
    } else {
      return numberOfLines;
    }
  }
};

// 3. Collect the bet amount
const getBet = (balance, lines) => {
  while (true) {
    const bet = prompt("Enter your bet: ");
    const numberBet = parseFloat(bet);

    // checking for vaild of lines
    if (isNaN(numberBet) || numberBet <= 0 || numberBet > balance / lines) {
      console.log("Invaild Bet, Try again.");
    } else {
      return numberBet;
    }
  }
};

// Spin function
const spin = () => {
  // pushing values into an array2
  const symbols = [];
  for (const [symbol, count] of Object.entries(SYMBOLS_COUNT)) {
    for (let i = 0; i < count; i++) {
      symbols.push(symbol);
    }
  }
  const reels = [[]];
  for (let i = 0; i < COLS; i++) {
    reels.push([]);
    const reelSymbols = [...symbols];
    for (let j = 0; j < ROWS; j++) {
      const randomIndex = Math.floor(Math.random() * reelSymbols.length);
      const selectedSymbol = reelSymbols[randomIndex];

      // pushing content into the reels arrays
      reels[i].push(selectedSymbol);
      reelSymbols.splice(randomIndex, 1);
    }
  }
  return reels;
};

// transpose a matrix or an array
const transpose = (reels) => {
  const rows = [];
  // collecting data and pasing itinto our new array
  for (let i = 0; i < ROWS; i++) {
    rows.push([]);
    for (let j = 0; j < COLS; j++) {
      rows[i].push(reels[i][j]);
    }
  }
  return rows;
};

// printing of letters

const printRows = (rows) => {
  for (const row of rows) {
    let rowString = "";
    for (const [i, symbol] of row.entries()) {
      rowString += symbol;
      if (i != row.length - 1) {
        rowString += " | ";
      }
    }
    console.log(rowString);
  }
};

// 5. Check if the user won
const getWinnings = (rows, bet, lines) => {
  let winnings = 0;
  for (let row = 0; row < lines; row++) {
    const symbols = rows[row];
    // checking if all the symbols are the same
    let allSame = true;

    for (const symbol of symbols) {
      if (symbol != symbols[0]) {
        allSame = false;
        break;
      }
    }

    if (allSame) {
      winnings += bet * SYMBOLS_VALUE[symbols[0]];
    }
  }

  return winnings;
};

// 6. if yes pay them their winnings or else take their bet

const game = () => {
  let balance = deposit();

  while (true) {
    console.log("You have a balance of $" + balance);
    const numberOfLines = getNumberOfLines();
    const bet = getBet(balance, numberOfLines);
    balance -=  bet * numberOfLines;
    const reels = spin();
    const rows = transpose(reels);
    printRows(rows);
    const winnings = getWinnings(rows, bet, numberOfLines);
    balance += winnings;
    console.log("you won, $" + winnings.toString());

    if (balance <= 0) {
        console.log("Insufficient Fund!");
        break;
    }

    const playAgain = prompt("Do you want  to Continue (yes/no)? ");
    if(playAgain != "yes") break;
  }
};

game();

