// --- Define main output element ---
const recommendationEl = document.getElementById("recommendation");

function analyzeStock() {
  const stockName = document.getElementById("stockName").value.trim();
  const rsi = parseFloat(document.getElementById("rsiValue").value);
  const trend = document.getElementById("trendValue").value;
  const risk = document.getElementById("riskLevel").value;

  if (!stockName || isNaN(rsi) || rsi < 0 || rsi > 100) {
    alert("Please enter a valid stock name and RSI value between 0 and 100.");
    return;
  }

  // Show analyzing effect
  const resultSection = document.querySelector(".result-section");
  resultSection.classList.add("fade");
  recommendationEl.innerHTML = "⏳ Analyzing...";
  document.getElementById("reasoning").innerHTML = "";
  document.getElementById("confidence").innerText = "";

  setTimeout(() => {
    let action = "";
    let reasoning = "";

    // --- Base RSI Logic ---
    if (rsi < 30) {
      action = "BUY";
      reasoning = "RSI below 30 indicates oversold conditions — potential rebound opportunity.";
    } else if (rsi >= 30 && rsi <= 70) {
      action = "HOLD";
      reasoning = "RSI is neutral — the market shows stable momentum.";
    } else if (rsi > 70 && rsi <= 80) {
      action = "SELL";
      reasoning = "RSI between 70–80 suggests overbought levels — profits can be booked.";
    } else if (rsi > 80 && rsi <= 90) {
      action = "STRONG SELL";
      reasoning = "RSI above 80 indicates extreme overbought levels — correction likely.";
    } else if (rsi > 90) {
      action = "EXIT";
      reasoning = "RSI above 90 represents a potential market peak — best to exit positions completely.";
    }

    // --- Adjust Action Based on TREND ---
    if (trend === "uptrend") {
      if (action === "SELL") action = "HOLD";
      else if (action === "STRONG SELL") action = "SELL";
      reasoning += " The trend is upward, showing strength and supporting continued momentum.";
    } else if (trend === "downtrend") {
      if (action === "BUY") {
        if (risk === "low" || risk === "beginner") {
          action = "SELL";
          reasoning += " Market is oversold but still falling — safer to sell or avoid new entries.";
        } else {
          action = "HOLD";
          reasoning += " Oversold but downtrend continues — risk-takers can hold cautiously.";
        }
      } else if (action === "HOLD" && rsi > 60) {
        action = "SELL";
        reasoning += " Trend weakening with moderate RSI — advisable to sell.";
      } else {
        reasoning += " The trend is downward, so caution is advised.";
      }
    }

    // --- Modify Action for RISK PROFILE ---
    if (risk === "low" || risk === "beginner") {
      if (action === "HOLD" && rsi > 70) action = "SELL";
      if (action === "SELL" && rsi > 85) action = "EXIT";
      reasoning += " As a low-risk investor, it’s better to secure profits early.";
    } else if (risk === "medium") {
      reasoning += " As a medium-risk investor, consider partial booking or use stop losses.";
    } else if (risk === "high") {
      if (action === "SELL") action = "HOLD";
      if (action === "STRONG SELL") action = "SELL";
      reasoning += " With a high-risk profile, you can hold longer but must monitor closely.";
    }

    

    // --- Display Output with Emojis + Bold ---
    let emoji = "";
    let color = "";

    switch (action) {
      case "BUY":
        emoji = "🟢";
        color = "#00b894";
        break;
      case "HOLD":
        emoji = "🟡";
        color = "#f4c542";
        break;
      case "SELL":
        emoji = "🔴";
        color = "#ff4d4d";
        break;
      case "STRONG SELL":
        emoji = "🚨";
        color = "#e63946";
        break;
      case "EXIT":
        emoji = "🚨";
        color = "#6c757d";
        break;
      default:
        emoji = "📈";
        color = "#0077b6";
    }
    // --- Confidence Calculation ---
    let confidence = 100 - Math.abs(50 - rsi) / 0.6;
    if (!Number.isFinite(confidence)) confidence = 0;
    confidence = Math.min(Math.max(confidence, 0), 100).toFixed(1);

    recommendationEl.innerHTML = `${emoji} <strong>Recommendation:</strong> <span><b>${action}</b></span>`;
    recommendationEl.style.color = color;

    // --- Convert reasoning into bullet points ---
    const reasoningList = reasoning
      .split(".")
      .filter(line => line.trim() !== "")
      .map(line => `<li>${line.trim()}.</li>`)
      .join("");

    document.getElementById("reasoning").innerHTML = `
      <strong>Key Insights:</strong>
      <ul>${reasoningList}</ul>
    `;

    document.getElementById("confidence").innerText = `Confidence Level: ${confidence}%`;

    // --- Lock result section height after first analysis ---
    if (!resultSection.classList.contains("locked-size")) {
      const currentHeight = resultSection.offsetHeight + "px";
      resultSection.style.setProperty("--locked-height", currentHeight);
      resultSection.classList.add("locked-size");
    }

    // Remove fade effect
    setTimeout(() => {
      resultSection.classList.remove("fade");
    }, 300);
  }, 500); // delay for analyzing effect
}

// --- Feedback System (Yes / No buttons) ---
const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const feedbackMsg = document.getElementById("feedbackMsg");

likeBtn.addEventListener("click", () => {
  likeBtn.classList.add("active-yes");
  dislikeBtn.classList.remove("active-no");
  feedbackMsg.innerText = "✅ Thanks! FinAgent appreciates your positive feedback.";
});

dislikeBtn.addEventListener("click", () => {
  dislikeBtn.classList.add("active-no");
  likeBtn.classList.remove("active-yes");
  feedbackMsg.innerText = "⚠️ Feedback noted. FinAgent will adapt and improve!";
});

document.getElementById("analyzeBtn").addEventListener("click", analyzeStock);