import { select, number, input, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { addItem } from "../state/cart.js";
import { formatRupiah } from "../utils/format.js";
import { displayBanner } from "../utils/display.js";
import { cartBanner } from "../state/shared.js";

const mcdCibuburCoords = {
  name: "McDonald's Cibubur",
  latitude: -6.370295765814192,
  longitude: 106.89692481714827,
};

const coldWeatherMenus = [
  "Bubur Ayam McD",
  "Hot Tea",
  "Nasi Uduk McD",
  "Big Breakfast",
  "Ayam Spicy McD",
  "Spicy Chicken Bites",
  "Apple Pie",
];

const hotWeatherMenus = [
  "Ice Milo",
  "Fruit Tea Lemon",
  "Coca-Cola",
  "Sprite",
  "McFlurry Oreo",
  "Chocolate Sundae",
  "Ice Cream Cone",
];

const normalWeatherMenus = [
  "Big Mac",
  "Double Cheeseburger",
  "Ayam Krispy McD",
  "Chicken Muffin with Egg",
  "Fish Fillet Burger",
  "Choco Banana Pie",
];

function classifyWeather(weatherCode, temperature) {
  const isRainOrStorm =
    (weatherCode >= 51 && weatherCode <= 67) ||
    (weatherCode >= 80 && weatherCode <= 82) ||
    weatherCode >= 95;

  if (isRainOrStorm || temperature < 25) {
    return {
      condition: "Rainy / Cool",
      advice: "Cool or rainy weather, best paired with warm and spicy meals.",
      targetNames: coldWeatherMenus,
    };
  }

  if (temperature >= 30) {
    return {
      condition: "Sunny / Hot",
      advice:
        "Hot weather around Cibubur, cool down with cold drinks and ice cream.",
      targetNames: hotWeatherMenus,
    };
  }

  return {
    condition: "Partly Cloudy / Pleasant",
    advice: "Pleasant weather today, enjoy McDonald's signature favorites.",
    targetNames: normalWeatherMenus,
  };
}

async function getWeatherRecommendation() {
  const { latitude, longitude, name } = mcdCibuburCoords;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FJakarta`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather API responded with status ${response.status}`);
  }

  const data = await response.json();
  if (!data.current) {
    throw new Error("Invalid weather data");
  }

  const current = data.current;
  const analysis = classifyWeather(
    current.weather_code,
    current.temperature_2m,
  );

  const menuList = Array.isArray(state.menu) ? state.menu : [];
  const allMenus = menuList.flatMap((categoryObj) =>
    Object.values(categoryObj).flat(),
  );

  const recommendedItems = allMenus.filter((item) =>
    analysis.targetNames.includes(item.name),
  );

  return {
    location: name,
    coords: `${latitude}, ${longitude}`,
    temperature: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    condition: analysis.condition,
    advice: analysis.advice,
    items:
      recommendedItems.length > 0 ? recommendedItems : allMenus.slice(0, 5),
  };
}

function printWeatherBox(weather) {
  const tempText = `${weather.temperature}°C (Humidity ${weather.humidity}%)`;
  const windText = `${weather.windSpeed} km/h`;

  console.log("");
  console.log(" ┌────────────────────────────────────────────────────────┐");
  console.log(" │           WEATHER ANALYSIS & MENU SUGGESTION           │");
  console.log(" ├────────────────────────────────────────────────────────┤");
  console.log(` │ Location    : ${weather.location.padEnd(40)} │`);
  console.log(` │ Coordinates : ${weather.coords.padEnd(40)} │`);
  console.log(` │ Condition   : ${weather.condition.padEnd(40)} │`);
  console.log(` │ Temperature : ${tempText.padEnd(40)} │`);
  console.log(` │ Wind Speed  : ${windText.padEnd(40)} │`);
  console.log(" └────────────────────────────────────────────────────────┘");
  console.log(` Note: ${weather.advice}\n`);
}

export async function recommendationScreen(data) {
  displayBanner();
  cartBanner();

  if (data.message) {
    console.log(`\n${data.message}`);
  }

  let weatherData;
  try {
    console.log("\nFetching McDonald's Cibubur weather data...");
    weatherData = await getWeatherRecommendation();
  } catch {
    return {
      screen: "category",
      data: {},
      message: "[!] Weather data unavailable. Redirected to menu categories.",
    };
  }

  printWeatherBox(weatherData);

  const selectedIndex = await select({
    message: "Choose a recommended menu:",
    choices: [
      ...weatherData.items.map((item, index) => ({
        name: `${item.name} - ${formatRupiah(item.price)}`,
        value: index,
      })),
      new Separator(),
      { name: "Main Menu", value: "main" },
      { name: "Back", value: "back" },
    ],
    pageSize: weatherData.items.length + 3,
    loop: false,
  });

  if (selectedIndex === "main") {
    return { screen: "main", data: {}, message: "" };
  }

  if (selectedIndex === "back") {
    return { screen: "category", data: {}, message: "" };
  }

  const chosenItem = weatherData.items[selectedIndex];
  const quantity = await number({
    message: `How many ${chosenItem.name} do you want to order : `,
    min: 1,
    step: 1,
    required: true,
  });
  const note = await input({
    message: "Add a note (optional):",
    default: "",
  });

  addItem(chosenItem, quantity, note);

  return {
    screen: "recommendation",
    data: {},
    message: `[+] ${quantity}x ${chosenItem.name} added to cart.`,
  };
}
