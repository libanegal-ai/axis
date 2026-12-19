const regionFilter = document.querySelector("#regionFilter");
const periodFilter = document.querySelector("#periodFilter");
const chartPeriod = document.querySelector("#chartPeriod");

const regionData = {
  "Global": ["18.6M", "12.4K", "68.2 GW", "7.8"],
  "Europe": ["5.1M", "3.8K", "21.4 GW", "8.4"],
  "North America": ["4.8M", "2.9K", "19.7 GW", "7.2"],
  "Asia Pacific": ["7.9M", "4.6K", "24.8 GW", "9.1"]
};

function updateDashboard() {
  const values = regionData[regionFilter.value];
  ["#fleetMetric", "#chargeMetric", "#gridMetric", "#velocityMetric"].forEach((selector, index) => {
    document.querySelector(selector).textContent = values[index];
  });
  chartPeriod.textContent = `${periodFilter.value} PERIOD`;
  localStorage.setItem("axis-region", regionFilter.value);
  localStorage.setItem("axis-period", periodFilter.value);
}

const savedRegion = localStorage.getItem("axis-region");
const savedPeriod = localStorage.getItem("axis-period");
if (savedRegion && regionFilter) regionFilter.value = savedRegion;
if (savedPeriod && periodFilter) periodFilter.value = savedPeriod;

regionFilter?.addEventListener("change", updateDashboard);
periodFilter?.addEventListener("change", updateDashboard);
updateDashboard();
