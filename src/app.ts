import express from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});


function parseOperand(value: unknown): number | null {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

// endpoint
app.get('/api/v1/add', function (req, res) {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);
  if (a === null || b === null) {
    return res.status(400).json({ error: 'Invalid operands' });
  }
  return res.status(200).json({ result: a + b });
});

// subtract endpoint
app.get('/api/v1/subtract', function (req, res) {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);
  if (a === null || b === null) {
    return res.status(400).json({ error: 'Invalid operands' });
  }
  return res.status(200).json({ result: a - b });
});

// multiply endpoint
app.get('/api/v1/multiply', function (req, res) {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);
  if (a === null || b === null) {
    return res.status(400).json({ error: 'Invalid operands' });
  }
  return res.status(200).json({ result: a * b });
});

// divide endpoint
app.get('/api/v1/divide', function (req, res) {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);
  if (a === null || b === null) {
    return res.status(400).json({ error: 'Invalid operands' });
  }
  if (b === 0) {
    return res.status(400).json({ error: 'Division by zero' });
  }
  return res.status(200).json({ result: a / b });
});