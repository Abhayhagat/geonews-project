# 🌍 GeoNews Globe

An interactive 3D globe web application that lets you explore **live news**, **country statistics**, and **geo-information** for any country in the world — just by clicking on it.

---

## 🚀 Features

- 🌐 **3D Interactive Globe** — Powered by [Globe.gl](https://globe.gl/) with real Earth imagery
- 📰 **Live Country News** — Fetches real-time articles via [NewsAPI](https://newsapi.org/) (auto-refreshes every 30 seconds)
- 📊 **Country Statistics** — View Population, GDP, Area, and HDI for major countries
- 🔍 **Country Search** — Instantly search and fly to any country on the globe
- 🏷️ **Country Labels** — All countries labelled on the globe surface
- 🎨 **Smooth Animations** — Auto-rotating globe with animated fly-to on country select
- 🔔 **Toast Notifications** — Friendly feedback messages on country load

---

## 🗂️ Project Structure

```
final project/
├── index.html                  # Main HTML entry point
├── app.js                      # Core application logic
├── style.css                   # Styling and layout
├── countries-coordinates.json  # Country name + lat/lng data for labels & search
└── README.md                   # Project documentation
```

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| [Globe.gl](https://globe.gl/) | 3D WebGL Globe rendering |
| [Three.js](https://threejs.org/) | Underlying 3D engine for Globe.gl |
| [NewsAPI](https://newsapi.org/) | Fetching live country news articles |
| [world.geo.json](https://github.com/johan/world.geo.json) | Country polygon boundaries |
| Vanilla JS / HTML / CSS | Core application logic and styling |

---

## ⚙️ Setup & Usage

### 1. Clone or Download the Project

```bash
git clone https://github.com/your-username/geonews-globe.git
cd geonews-globe
```

Or simply download and extract the ZIP.

### 2. Get a NewsAPI Key

1. Go to [https://newsapi.org/](https://newsapi.org/) and sign up for a free account.
2. Copy your API key.
3. Open `app.js` and replace the existing key on **line 12**:

```js
const apiKey = "YOUR_API_KEY_HERE";
```

### 3. Run the App

Since the app fetches local JSON files, you need a simple local server.

**Option A — VS Code Live Server (Recommended)**
- Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code.
- Right-click `index.html` → **Open with Live Server**.

**Option B — Python HTTP Server**
```bash
# Python 3
python -m http.server 5500
```
Then open `http://localhost:5500` in your browser.

**Option C — Node.js**
```bash
npx serve .
```

> ⚠️ **Do NOT open `index.html` directly via `file://`** — the local JSON fetch will fail due to CORS restrictions.

---

## 🗺️ How It Works

1. **Globe loads** world country polygons from `world.geo.json` and plots them as transparent overlays.
2. **Labels** are placed using coordinates from `countries-coordinates.json`.
3. **Click a country** on the globe → the side panel opens.
4. The panel has **3 tabs**:
   - **News** — Fetches the latest 6 articles for that country from NewsAPI (refreshes every 30s).
   - **Stats** — Shows static key statistics (population, GDP, area, HDI).
   - **Info** — General info placeholder for the selected country.
5. **Search bar** filters countries in real time; selecting one animates the globe to fly to that location.

---

## 📡 API Reference

### NewsAPI — `/v2/everything`

| Parameter | Value |
|---|---|
| `q` | Country name (dynamic) |
| `pageSize` | 6 articles |
| `sortBy` | `publishedAt` (latest first) |
| `language` | `en` |
| `apiKey` | Your NewsAPI key |

> 🔑 Free NewsAPI plan allows **100 requests/day** and works only on `localhost` for development.

---

## 📦 Country Stats Database

Currently hardcoded in `app.js` for the following countries:

| Country | Population | GDP | Area | HDI |
|---|---|---|---|---|
| USA | 331M | $25.5T | 9.8M km² | 0.926 |
| Russia | 144M | $2.2T | 17.1M km² | 0.822 |
| China | 1.41B | $17.9T | 9.6M km² | 0.768 |
| India | 1.44B | $3.7T | 3.3M km² | 0.644 |
| Germany | 84M | $4.1T | 357K km² | 0.942 |
| Brazil | 215M | $1.9T | 8.5M km² | 0.754 |

> Stats for other countries show `—` (placeholder). You can extend the `statsDb` object in `app.js` to add more countries.

---

## 🔮 Future Improvements

- [ ] Expand `statsDb` to cover all countries using a REST countries API
- [ ] Add a **Weather** tab for real-time weather per country
- [ ] Add **color-coded choropleth** layers (e.g., by GDP or population)
- [ ] Dark/Light mode toggle
- [ ] Mobile responsive layout

---

## 📄 License

This project is for educational purposes. NewsAPI usage is subject to their [Terms of Service](https://newsapi.org/terms).

---

> Built with ❤️ using Globe.gl and NewsAPI
