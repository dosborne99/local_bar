var express = require('express');
var router = express.Router();
var config = require('../config');

/* Passthrough for the Yelp business search endpoint */
router.get('/', async function(req, res, next) {
  var city = req.query.city;
  if (!city) {
    return res.status(400).json({ error: 'Please provide a city, e.g. /bars?city=Atlanta' });
  }
  if (!config.yelpApiKey) {
    return res.status(500).json({ error: 'YELP_API_KEY is not set on the server' });
  }

  var url = new URL('https://api.yelp.com/v3/businesses/search');
  url.searchParams.set('term', 'bar');
  url.searchParams.set('location', city);

  try {
    var response = await fetch(url, {
      headers: { Authorization: 'Bearer ' + config.yelpApiKey, Accept: 'application/json' }
    });
    var body = await response.json();
    res.status(response.status).json(body);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
