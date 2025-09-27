document.getElementById("apiForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const apiKey = document.getElementById("apiKey").value;
  const summaryEl = document.getElementById("summary");
  const tradesEl = document.getElementById("trades");
  const resultsEl = document.getElementById("results");

  resultsEl.classList.remove("hidden");

  try {
    // ✅ Add Bearer here
    const summaryResponse = await fetch("http://localhost:3000/api/summary", {
      headers: { Authorization: `Bearer ${apiKey}` }
    });
    const summaryData = await summaryResponse.json();
    summaryEl.textContent = JSON.stringify(summaryData, null, 2);

    // ✅ Add Bearer here
    const tradesResponse = await fetch("http://localhost:3000/api/trades", {
      headers: { Authorization: `Bearer ${apiKey}` }
    });
    const tradesData = await tradesResponse.json();
    renderTrades(tradesData);

  } catch (error) {
    summaryEl.textContent = "❌ Error fetching data";
    tradesEl.textContent = error.message;
  }
});

function renderTrades(trades) {
  const tradesEl = document.getElementById("trades");

  if (!Array.isArray(trades) || trades.length === 0) {
    tradesEl.innerHTML = "<p>No trades found.</p>";
    return;
  }

  let html = "<table><thead><tr><th>ID</th><th>Ticker</th><th>Profit</th></tr></thead><tbody>";
  trades.forEach(t => {
    html += `<tr>
      <td>${t.id || "-"}</td>
      <td>${t.ticker || "-"}</td>
      <td class="${t.profit >= 0 ? "profit" : "loss"}">${t.profit}</td>
    </tr>`;
  });
  html += "</tbody></table>";

  tradesEl.innerHTML = html;
}
