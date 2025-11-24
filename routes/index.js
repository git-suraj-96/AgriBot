require("dotenv").config();

var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index');
});

router.get('/index2', function(req, res, next) {
  res.render('index2');
});

async function askAI(query) {
  const userText = query;

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.api}`, // <-- apna OpenRouter API key daalo apii key naya lene ke liye tumko pehle router web pae ja kar pehle apne model ko search karo aur uske baad new api create karo aur use karo
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo", // koi bhi model use kar sakte ho
          messages: [{ role: "user", content: userText }],  
        }),
      }
    );

    const data = await response.json();

    if (data.choices && data.choices[0].message) {
      return data.choices && data.choices[0].message;
    } 
    
  } catch (err) {
    return "Something went wrong "+err;
  }
}


// function for askai
router.post('/askbot', async(req, res)=>{
  const query = req.body.query;
  console.log(askAI(query));
  data = await askAI(query);
  return res.json({
    data : data
  })
})

module.exports = router;
