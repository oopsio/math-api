import express from 'express';
import { create, all } from 'mathjs';

const app = express();
const math = create(all);

// Middleware to parse JSON requests
app.use(express.json());

// Function to solve an arithmetic problem
function solveArithmetic(problem) {
  try {
    return math.evaluate(problem);
  } catch (error) {
    return 'Invalid Problem';
  }
}

// Function to solve a fraction problem
function solveFraction(problem) {
  try {
    return math.evaluate(problem);
  } catch (error) {
    return 'Invalid Fraction';
  }
}

// Function to solve algebraic problems (e.g., 2x + 3 = 7)
function solveAlgebra(problem) {
  try {
    const expr = math.parse(problem);
    const solution = math.simplify(expr);
    return solution.toString();
  } catch (error) {
    return 'Invalid Algebraic Expression';
  }
}

// Function to solve quadratic equations (ax^2 + bx + c = 0)
function solveQuadratic(a, b, c) {
  const discriminant = b * b - 4 * a * c;
  if (discriminant < 0) {
    return 'No real solutions';
  }

  const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
  const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);

  return { x1, x2 };
}

// API Route to solve random problems
app.get('/solveProblem', (req, res) => {
  const problemTypes = ['arithmetic', 'fraction', 'algebra', 'quadratic'];
  const type = problemTypes[Math.floor(Math.random() * problemTypes.length)];

  let problem, solution;

  switch (type) {
    case 'arithmetic': {
      const a = Math.floor(Math.random() * 100);
      const b = Math.floor(Math.random() * 100);
      const operations = ['+', '-', '*', '/'];
      const operation = operations[Math.floor(Math.random() * operations.length)];
      problem = `${a} ${operation} ${b}`;
      solution = solveArithmetic(problem);
      break;
    }
    case 'fraction': {
      const a = math.fraction(Math.floor(Math.random() * 10) + 1, Math.floor(Math.random() * 10) + 1);
      const b = math.fraction(Math.floor(Math.random() * 10) + 1, Math.floor(Math.random() * 10) + 1);
      const operations = ['+', '-', '*', '/'];
      const operation = operations[Math.floor(Math.random() * operations.length)];
      problem = `${a} ${operation} ${b}`;
      solution = solveFraction(problem);
      break;
    }
    case 'algebra': {
      const a = Math.floor(Math.random() * 10) + 1;
      const b = Math.floor(Math.random() * 10) + 1;
      const c = Math.floor(Math.random() * 10) + 1;
      problem = `${a}x + ${b} = ${c}`;
      solution = solveAlgebra(problem);
      break;
    }
    case 'quadratic': {
      const a = Math.floor(Math.random() * 5) + 1;
      const b = Math.floor(Math.random() * 10) + 1;
      const c = Math.floor(Math.random() * 10) + 1;
      problem = `${a}x^2 + ${b}x + ${c} = 0`;
      solution = solveQuadratic(a, b, c);
      break;
    }
    default:
      problem = 'Invalid Problem Type';
      solution = 'No solution found';
  }

  res.json({ problem, solution });
});

// Start the server
const port = 3000;
app.listen(port, () => {
  console.log(`Math problem solver API is running on http://localhost:${port}`);
});