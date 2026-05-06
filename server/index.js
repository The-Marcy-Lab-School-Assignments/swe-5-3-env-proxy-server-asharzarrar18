require('dotenv').config();
const path = require('path');
const express = require('express');

const port = 8080;
const pathToFrontend = path.join(__dirname, '../frontend');
const app = express();

const serveStatic = express.static(pathToFrontend);

app.use(serveStatic);

app.get('/api/gifs/trending', async (req, res) => {
  try {
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/trending?api_key=${process.env.GIPHY_API_KEY}&limit=50`
    )

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Failed to fetch trending gifs' });
    }

    const data = await response.json()

    return res.json(data);
  } catch (error) {
    console.warn(error)
    return res.status(500).json({ error: 'Server error while fetching trending gifs' })
  }
})

app.get('/api/gifs/search', async (req, res) => {
  try {
    const searchTerm = req.query.q || ''

    const response = await fetch(
      `https://api.giphy.com/v1/gifs/search?api_key=${process.env.GIPHY_API_KEY}&q=${encodeURIComponent(searchTerm)}&limit=50`
    )

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Failed to fetch searched gifs' });
    }

    const data = await response.json()

    return res.json(data)
  } catch (error) {
    console.warn(error)
    return res.status(500).json({ error: 'Server error while searching gifs' })
  }
})



app.listen(port, () => console.log(`listening at http://localhost:${port}`)); 