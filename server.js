const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/proxy', async (req, res) => {
  const { target, headers, payload } = req.body;

  try {
    const response = await axios.post(target, payload, { headers });
    res.status(response.status).json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { message: err.message });
  }
});

const PORT = process.env.PORT || 3000; // ganti baris app.listen
app.listen(PORT, () => console.log(`Proxy running at port ${PORT}`));