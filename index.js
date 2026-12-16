require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

// Basic Configuration
const port = process.env.PORT || 3000;

app.use(cors());

app.use('/public', express.static(`${process.cwd()}/public`));

app.get('/', function(req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Your first API endpoint
app.get('/api/hello', function(req, res) {
  res.json({ greeting: 'hello API' });
});
app.use(express.urlencoded({ extended: false }));
const urls = [];

app.post('/api/shorturl', (req, res) => {
  const url = req.body.url;
  if (!/^https?:\/\//.test(url)) {
    return res.json({ error: 'invalid url' });
  }
  urls.push(url);
  res.json({ original_url: url, short_url: urls.length });
});
app.get('/api/shorturl/:number', (req, res) => {
  const number = Number(req.params.number);
  const url = urls[number - 1];
  res.redirect(url);
    
});


app.listen(port, function() {
  console.log(`Listening on port ${port}`);
});
