export default async function handler(req, res) {
  try {
    const property = req.body;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: "llama3-70b-8192",
        messages: [
          {
            role: "system",
            content: "You are an expert real estate listing writer. Produce MLS-safe descriptions and social media captions. Avoid all Fair Housing–sensitive terms."
          },
          {
            role: "user",
            content: JSON.stringify(property)
          }
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();

    const output = data.choices?.[0]?.message?.content || "";

    res.status(200).json({
      result: JSON.stringify(JSON.parse(output))
    });
  } catch (error) {
    console.error("Groq API Error:", error);
    res.status(500).json({ error: "AI generation failed." });
  }
}
