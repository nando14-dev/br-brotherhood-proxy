const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const COC_API = 'https://api.clashofclans.com/v1';
const TOKEN = process.env.COC_TOKEN;

app.get('/clan', async (req, res) => {
  try {
    const tag = '%23P9P2RRG';
    const response = await axios.get(`${COC_API}/clans/${tag}`, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ 
      error: err.message,
      details: err.response?.data
    });
  }
});

app.get('/clan/members', async (req, res) => {
  try {
    const tag = '%23P9P2RRG';
    const response = await axios.get(`${COC_API}/clans/${tag}/members`, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ 
      error: err.message,
      details: err.response?.data
    });
  }
});

app.get('/clan/warlog', async (req, res) => {
  try {
    const tag = '%23P9P2RRG';
    const response = await axios.get(`${COC_API}/clans/${tag}/warlog`, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ 
      error: err.message,
      details: err.response?.data
    });
  }
});

app.get('/myip', async (req, res) => {
  const response = await axios.get('https://api.ipify.org?format=json');
  res.json(response.data);
});

const PORT = process.env.PORT || 3000;
app.get('/clan/currentwar', async (req, res) => {
  try {
    const tag = '%23P9P2RRG'
    const response = await axios.get(`${COC_API}/clans/${tag}/currentwar`, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    })
    res.json(response.data)
  } catch (err) {
    res.status(err.response?.status || 500).json({
      error: err.message,
      details: err.response?.data
    })
  }
})
app.listen(PORT, () => console.log(`Proxy rodando na porta ${PORT}`));

// Grupo da CWL (times e membros)
app.get('/clan/cwl', async (req, res) => {
  try {
    const tag = '%23P9P2RRG'
    const response = await axios.get(`${COC_API}/clans/${tag}/currentwar/leaguegroup`, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    })
    res.json(response.data)
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message, details: err.response?.data })
  }
})

// Guerra específica da CWL por tag
app.get('/clan/cwl/war/:warTag', async (req, res) => {
  try {
    const warTag = req.params.warTag.replace('#', '%23')
    const response = await axios.get(`${COC_API}/clanwarleagues/wars/${warTag}`, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    })
    res.json(response.data)
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message, details: err.response?.data })
  }
})