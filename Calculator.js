"use strict";
const readline = require("readline");

function calculate(first, operator, second) {
	switch (operator) {
		case "+":
			return first + second;
		case "-":
			return first - second;
		case "*":
			return first * second;
		case "/":
			if (second === 0) throw new Error("Cannot divide by zero.");
			return first / second;
		default:
			throw new Error("Unsupported operator. Use +, -, *, or /.");
	}
}

const input = process.argv.slice(2);

if (input.length === 3) {
	const [first, operator, second] = input;
	const a = Number(first);
	const b = Number(second);
	if (!Number.isFinite(a) || !Number.isFinite(b)) {
		console.error("Please provide two valid numbers.");
		process.exitCode = 1;
	} else {
		try {
			console.log(calculate(a, operator, b));
		} catch (error) {
			console.error(error.message);
			process.exitCode = 1;
		}
	}
} else {
	const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
	rl.question("Enter a calculation (for example, 12 * 3): ", (line) => {
		const match = line.trim().match(/^(-?(?:\d+\.?\d*|\.\d+))\s*([+*/-])\s*(-?(?:\d+\.?\d*|\.\d+))$/);
		if (!match) {
			console.error("Enter two numbers and an operator (+, -, *, /).");
			process.exitCode = 1;
		} else {
			try {
				console.log(calculate(Number(match[1]), match[2], Number(match[3])));
			} catch (error) {
				console.error(error.message);
				process.exitCode = 1;
			}
		}
		rl.close();
	});
}
