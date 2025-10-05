# 🌡️ Global Land-Surface Temperature Heatmap

A D3.js-powered heatmap that visualizes **monthly global land-surface temperatures** from **1753 to 2015** using data provided by [freeCodeCamp’s Project Reference Data](https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/global-temperature.json).

This project showcases how **temperature variance over centuries** can be visualized using **scales, axes, legends, and interactive tooltips** with D3.js.

---

## 📸 Demo Screenshot
![Heatmap Screenshot](./image.png) 

---

## 🚀 Features
- **📊 Heatmap Visualization** of temperature data (1753–2015)
- **🎨 Color Encoding** to display temperature ranges
- **📍 Interactive Tooltip** to show details for each cell:
  - Year
  - Month
  - Actual temperature
  - Variance
- **📏 Axes & Legend** for easier interpretation
- **🖱️ Hover Effect** highlights selected cells

---

## 🗂️ Project Structure
```bash
├── index.html # Main HTML page
├── style.css # Styling for layout, tooltip & heatmap
├── script.js # D3.js logic for rendering the chart
└── README.md # Project documentation
```

---

## 🛠️ Technologies Used
- **HTML5** – Page structure
- **CSS3** – Styling, tooltip design, responsiveness
- **JavaScript (ES6)** – Scripting logic
- **D3.js v7** – Data-driven document manipulation and visualization

---

## 📦 Data Source
The dataset used is provided by freeCodeCamp:
- **URL:** [Global Temperature Data (JSON)](https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/global-temperature.json)
- **Fields:**
  - `baseTemperature` – Reference baseline temperature
  - `monthlyVariance` – Yearly variance for each month

---
## 💡 How It Works

- Fetches the dataset from **freeCodeCamp’s GitHub**.
- Uses **D3 Scales**:
  - `scaleBand` for the **X (Years)** and **Y (Months)** axes  
  - `scaleQuantize` for mapping **temperature → color**
- Draws **cells (rectangles)** representing each **month & year**.
- On **hover**, shows a **tooltip** with detailed data for that cell.
- Adds a **color legend** to indicate the temperature scale.

---

## 🎨 Color Scale

The temperature ranges are represented using a diverging color palette:

> **Cold → Warm**  
> **Blue → Light Blue → Yellow → Orange → Red → Dark Red**

---

## 🖼️ Preview

- **X-axis:** Years *(1753–2015)*
- **Y-axis:** Months *(January–December)*
- **Cells:** Colored according to **temperature variance**
- **Legend:** Displays corresponding **temperature values**

---

## 📜 License

This project is for **educational purposes** under the **MIT License**.

---

## ✍️ Author

Built by **Landoh Clansy** as part of the  
**freeCodeCamp Data Visualization Certification**.
