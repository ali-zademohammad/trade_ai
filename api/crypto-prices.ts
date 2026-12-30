

export default async function handler(req: any, res: any) {
  try {
    const symbols = [
      "BTCUSDT",
      "ETHUSDT",
      "BNBUSDT",
      "SOLUSDT",
      "XRPUSDT",
      "ADAUSDT",
      "DOGEUSDT",
      "TRXUSDT",
      "LINKUSDT",
      "LTCUSDT"
    ];

    const url =
      "https://api.binance.com/api/v3/ticker/price?symbols=" +
      encodeURIComponent(JSON.stringify(symbols));

    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).json({
        error: "خطا در دریافت قیمت از Binance"
      });
    }

    const data = await response.json();

    const prices: Record<string, any> = {};

    for (const item of data) {
      const symbol = item.symbol.replace("USDT", "");

      prices[symbol] = {
        symbol,
        price: Number(item.price),
        timestamp: Date.now()
      };
    }

    res.setHeader(
      "Cache-Control",
      "s-maxage=5, stale-while-revalidate=10"
    );

    return res.status(200).json({
      prices,
      serverTime: Date.now()
    });

  } catch (error) {
    console.error("Crypto API Error:", error);

    return res.status(500).json({
      error: "خطا در دریافت اطلاعات بازار"
    });
  }
}
