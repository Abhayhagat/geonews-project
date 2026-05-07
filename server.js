app.get('/news', (req, res) => {
  const country = req.query.country;

  res.json({
    country,
    news: [
      "Sample news 1",
      "Sample news 2",
      "Sample news 3"
    ],
    riskLevel: "moderate"
  });
});

