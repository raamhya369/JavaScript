const readline = require("node:readline");

const input = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

input.question("Enter 4 numbers separated by spaces: ", (answer) => {
  const values = answer.trim().split(/\s+/).map(Number);

  if (values.length !== 4 || values.some((value) => !Number.isFinite(value))) {
    console.log("Please enter exactly 4 valid numbers.");
  } else {
    const average = values.reduce((sum, value) => sum + value, 0) / values.length;
    console.log("Average:", average);
  }

  input.close();
});