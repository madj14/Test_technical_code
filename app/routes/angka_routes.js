module.exports = function (app) {
  app.post('/angka', (req, res) => {
    console.log(req.body);
    res.send('test');
  });
};