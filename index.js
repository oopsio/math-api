import express from 'express';
import { create, all } from 'mathjs';

const app = express();
const math = create(all);

// Middleware to parse JSON requests
app.use(express.json());

// Serve the landing page with Vercel Web Analytics
app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Math API - Vercel</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 20px;
    }
    .container {
      max-width: 900px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      padding: 40px;
    }
    h1 {
      color: #667eea;
      margin-bottom: 10px;
      font-size: 2.5em;
    }
    h2 {
      color: #764ba2;
      margin-top: 30px;
      margin-bottom: 15px;
      font-size: 1.8em;
      border-bottom: 2px solid #667eea;
      padding-bottom: 10px;
    }
    h3 {
      color: #667eea;
      margin-top: 20px;
      margin-bottom: 10px;
      font-size: 1.3em;
    }
    p {
      margin-bottom: 15px;
      color: #555;
    }
    code {
      background: #f4f4f4;
      padding: 2px 6px;
      border-radius: 4px;
      font-family: "Courier New", monospace;
      color: #e83e8c;
    }
    pre {
      background: #2d2d2d;
      color: #f8f8f2;
      padding: 20px;
      border-radius: 8px;
      overflow-x: auto;
      margin: 15px 0;
      font-family: "Courier New", monospace;
    }
    .endpoint {
      background: #f8f9fa;
      border-left: 4px solid #667eea;
      padding: 15px;
      margin: 15px 0;
      border-radius: 4px;
    }
    .method {
      display: inline-block;
      background: #28a745;
      color: white;
      padding: 4px 12px;
      border-radius: 4px;
      font-weight: bold;
      margin-right: 10px;
    }
    .badge {
      display: inline-block;
      background: #764ba2;
      color: white;
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 0.8em;
      margin-left: 10px;
    }
    ul {
      margin-left: 20px;
      margin-bottom: 15px;
    }
    li {
      margin-bottom: 8px;
    }
    .note {
      background: #fff3cd;
      border-left: 4px solid #ffc107;
      padding: 15px;
      margin: 15px 0;
      border-radius: 4px;
    }
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #ddd;
      text-align: center;
      color: #777;
    }
  </style>
  <!-- Vercel Web Analytics -->
  <script>
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  </script>
  <script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
  <div class="container">
    <h1>🔢 Math API <span class="badge">v1.0.0</span></h1>
    <p>A simple and powerful API for solving mathematical problems, including arithmetic, fractions, algebra, and quadratic equations.</p>
    
    <h2>📚 API Documentation</h2>
    
    <div class="endpoint">
      <h3><span class="method">GET</span>/solveProblem</h3>
      <p><strong>Description:</strong> Generates and solves a random mathematical problem.</p>
      <p><strong>Response:</strong> Returns a JSON object containing the problem and its solution.</p>
      
      <h4>Example Request:</h4>
      <pre>curl http://localhost:3000/solveProblem</pre>
      
      <h4>Example Response:</h4>
      <pre>{
  "problem": "42 + 17",
  "solution": 59
}</pre>
    </div>

    <h2>🎯 Supported Problem Types</h2>
    <ul>
      <li><strong>Arithmetic:</strong> Basic operations (+, -, *, /) with random integers</li>
      <li><strong>Fractions:</strong> Operations with fractional numbers</li>
      <li><strong>Algebra:</strong> Simple algebraic expressions (e.g., 2x + 3 = 7)</li>
      <li><strong>Quadratic:</strong> Quadratic equations (ax² + bx + c = 0)</li>
    </ul>

    <h2>🚀 Getting Started</h2>
    <p>To use this API, simply make a GET request to the <code>/solveProblem</code> endpoint:</p>
    
    <h3>Using cURL:</h3>
    <pre>curl http://localhost:3000/solveProblem</pre>
    
    <h3>Using JavaScript (Fetch API):</h3>
    <pre>fetch('http://localhost:3000/solveProblem')
  .then(response => response.json())
  .then(data => console.log(data));</pre>
    
    <h3>Using Python:</h3>
    <pre>import requests
response = requests.get('http://localhost:3000/solveProblem')
print(response.json())</pre>

    <div class="note">
      <strong>💡 Note:</strong> This API uses the powerful <a href="https://mathjs.org/" target="_blank">math.js</a> library for mathematical computations.
    </div>

    <h2>📊 Features</h2>
    <ul>
      <li>✅ Random problem generation</li>
      <li>✅ Multiple problem types (arithmetic, fractions, algebra, quadratic)</li>
      <li>✅ Accurate mathematical solutions using math.js</li>
      <li>✅ JSON API responses</li>
      <li>✅ Easy to integrate with any application</li>
    </ul>

    <div class="footer">
      <p>Built with ❤️ using Express.js and math.js</p>
      <p>© 2026 Math API by oopsio</p>
    </div>
  </div>
</body>
</html>
  `);
});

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