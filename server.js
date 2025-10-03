const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Substitua pela sua connection string do Neon
const pool = new Pool({
  connectionString: 'postgresql://yourname:senha123@ep-polished-mode-789123.us-east-2.aws.neon.tech/grammy2025',
  ssl: {
    rejectUnauthorized: false
  }
});

// Rota para obter todas as apresentações
app.get('/apresentacoes', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM apresentacoes ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rota para cadastrar apresentação
app.post('/apresentacoes', async (req, res) => {
  const { titulo, criador, url } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO apresentacoes (titulo, criador, url) VALUES ($1, $2, $3) RETURNING *',
      [titulo, criador, url]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});