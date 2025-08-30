import express from "express";
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const app = express();
const port = 3000;

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

const API_KEY = process.env.API_KEY;
const lat = process.env.LATITUDE;
const lon = process.env.LONGITUDE;

app.get("/", (req, res) => {
  res.render("index", { weather: null });
});

app.get("/getweather", async (req, res) => {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
    const response = await axios.get(url);

    const weatherDescription = response.data.weather[0].description;

    // Check if it's raining
    const isRaining = weatherDescription.toLowerCase().includes("rain")
      ? "Yes, it’s raining! 🌧️"
      : "Nope, it's not raining. ☀️";

    res.render("index", { weather: isRaining });

  } catch (error) {
    console.error("Can't get weather update:", error.message);
    res.render("index", { weather: "Sorry! Couldn't fetch the weather data." });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
