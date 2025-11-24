const inputBox = document.getElementById("text-area");
const mainBox = document.getElementById("main");
const sendBtn = document.getElementById("send");
const newChatBtn = document.getElementById("chat-btn");
const agricultureKeywords = [
  // Crops
  "wheat",
  "rice",
  "paddy",
  "maize",
  "corn",
  "sugarcane",
  "cotton",
  "millets",
  "pulses",
  "oilseeds",
  "barley",
  "sorghum",
  "groundnut",
  "mustard",
  "soybean",
  "sunflower",
  "jute",
  "tea",
  "coffee",
  "spices",
  "vegetables",
  "fruits",
  "banana",
  "mango",
  "apple",
  "grapes",
  "potato",
  "onion",
  "tomato",

  // Soil
  "soil",
  "ph",
  "salinity",
  "erosion",
  "land",
  "fertility",
  "manure",
  "compost",
  "biofertilizer",
  "vermicompost",
  "green manure",
  "mulching",

  // Water
  "irrigation",
  "drip",
  "sprinkler",
  "watershed",
  "rainwater",
  "tube well",
  "borewell",
  "waterlogging",
  "monsoon",
  "drought",

  // Pests & Disease
  "pesticide",
  "insecticide",
  "fungicide",
  "herbicide",
  "weed",
  "pest",
  "disease",
  "rust",
  "blight",
  "mildew",
  "aphid",
  "locust",
  "stem borer",
  "bollworm",
  "mite",
  "ipm",

  // Livestock
  "livestock",
  "cattle",
  "cow",
  "buffalo",
  "goat",
  "sheep",
  "pig",
  "duck",
  "poultry",
  "fish",
  "aquaculture",
  "fisheries",
  "bee",
  "honey",
  "silkworm",
  "sericulture",
  "dairy",
  "milk",
  "fodder",
  "feed",

  // Modern tech
  "tractor",
  "harvester",
  "drone",
  "precision",
  "sensor",
  "satellite",
  "iot",
  "mechanization",
  "greenhouse",
  "polyhouse",
  "hydroponics",

  // Climate
  "climate",
  "rainfall",
  "temperature",
  "humidity",
  "flood",
  "forecast",
  "el nino",
  "heat wave",
  "cold wave",
  "global warming",
  "climate change",

  // Market & Policy
  "msp",
  "subsidy",
  "loan",
  "insurance",
  "mandi",
  "market",
  "price",
  "agribusiness",
  "warehouse",
  "storage",
  "cold storage",
  "export",
  "import",
  "fpo",
  "cooperative",
  "contract farming",
  "organic certification",

  // Govt schemes
  "kisan",
  "pm-kisan",
  "soil health card",
  "fasal bima",
  "e-nam",
  "kvk",
  "nabard",

  //   my key word
  "crop",
  "hello",
  "fertilizer",
  "agriculture",
  "vegetable",

  //season
  "winter",
  "summer",
  "monsoon",
  "autumn",
];

const createInputbox = () => {
  const div = document.createElement("div");
  div.className = "input";

  const p = document.createElement("p");
  p.innerHTML = inputBox.value;

  div.append(p);

  mainBox.append(div);
};

const createOutputBox = (data) => {
  const div = document.createElement("div");
  div.className = "output";

  const p = document.createElement("p");
  p.innerHTML = data;

  p.addEventListener("click", () => {
    const msg = new SpeechSynthesisUtterance(data);
    msg.lang = "hi-IN"; // Language set kare
    msg.pitch = 1; // Pitch control (0 to 2)
    msg.rate = 0.9; // Speed control (0.1 to 10)
    window.speechSynthesis.speak(msg);
  });

  div.append(p);

  mainBox.append(div);
};

const demo = (
  data = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore tempora ab mollitia sequi quisquam quibusdam quasi explicabo tempore aspernatur amet. Numquam facere quo odio, labore sapiente molestias, animi doloremque sequi neque tempora laudantium iure reiciendis cumque voluptas esse quod, non quidem optio maxime obcaecati voluptate? "
) => {
  return data;
};

async function askAI() {
  const userText = inputBox.value;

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
    console.log(data);

    if (data.choices && data.choices[0].message) {
      console.log(data.choices[0].message.content);

      createOutputBox(data.choices[0].message.content);
    } else {
      alert("⚠️ Error: " + JSON.stringify(data));
      createOutputBox("Something went wrong...");
    }
  } catch (err) {
    createOutputBox("Something went wrong...\nTry again after sometime.");
    console.log(err);
  }

  // it will scroll body automaticaaly
  let height = mainBox.clientHeight;
  window.scroll(0, height + 500);
}

const filterQuery = (query) => {
  const text = query.toLowerCase(); // lowercase for matching

  return agricultureKeywords.some((keyword) => text.includes(keyword));
};

sendBtn.addEventListener("click", () => {
  if (inputBox.value === "") {
    alert("Please enter something in input-box");
  } else {
    createInputbox();

    if (filterQuery(inputBox.value)) {
      // for demo
      // createOutputBox(demo());

      // for real
      fetch("/askbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query : inputBox.value
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          if(data.data.content){
            createOutputBox(data.data.content);
          }else{
            createOutputBox("Sorry, Server error please try again after sometime.");
          }

        })
        .catch((err) => console.error(err));

      // askAI();
    } else {
      createOutputBox(demo("Please ask query only related to farming."));
    }
  }

  // it will clear input-box
  inputBox.value = "";

  // it will scroll body automaticaaly
  let height = mainBox.clientHeight;
  window.scroll(0, height + 500);
});

newChatBtn.addEventListener("click", () => {
  mainBox.innerHTML = "";
  createOutputBox(
    "Hello! I'm FarmTech Buddy. How can I assist you with your agricultural queries today?"
  );
});
