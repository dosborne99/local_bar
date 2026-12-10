// Settings are read from environment variables so the Yelp key never lives in the code.
module.exports = {
  yelpApiKey: process.env.YELP_API_KEY || process.env.TOKEN
};
