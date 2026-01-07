export async function handler(event) {
  const category = event.queryStringParameters.category || "general";
  const country = event.queryStringParameters.country || "us";

  const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${process.env.VITE_API_KEY}`;
  console.log("API KEY USED:", process.env.NEWS_API_KEY);

  try {
    const res = await fetch(url);
    const data = await res.json();

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
}
