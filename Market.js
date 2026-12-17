
async function updateBitcoin() {
  const card = [...document.querySelectorAll(".metric")]
    .find(el => el.querySelector("small")?.textContent.trim() === "Bitcoin");

  if (!card) return;

  const price = card.querySelector("strong");
  const status = card.querySelector("small:last-child");

  try {
    const response = await fetch(
      "https://api.exchange.coinbase.com/products/BTC-USD/ticker",
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Data unavailable");
    }

    const data = await response.json();
    const value = Number(data.price);

    if (!Number.isFinite(value) || value <= 0) {
      throw new Error("Invalid price");
    }

    price.textContent = value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD"
    });

    price.style.color = "#36d9a1";

    status.textContent =
      "Coinbase · " + new Date().toLocaleTimeString();

  } catch (error) {
    status.textContent = "Update failed";
  }
}

updateBitcoin();

setInterval(updateBitcoin, 60000);
