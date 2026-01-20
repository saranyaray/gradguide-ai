import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { role, level, timeline } = await req.json();

        const apiKey = process.env.OPENROUTER_API_KEY;
        if (!apiKey) {
            console.error("DEBUG: OPENROUTER_API_KEY is missing/undefined in process.env");
            return NextResponse.json({ error: "Server Error: OPENROUTER_API_KEY is not set in environment." }, { status: 500 });
        }

        const prompt = `
      You are an expert career mentor. Create a detailed placement preparation roadmap for a ${role} at a ${level} level, spanning ${timeline}.
      
      Return STRICTLY valid JSON with no markdown formatting. The JSON must follow this exact structure:
      {
        "targetRole": "${role}",
        "level": "${level}",
        "weeks": [
          {
            "week": 1,
            "title": "Week Title",
            "topics": ["Topic 1", "Topic 2", "Topic 3"],
            "resources": [
              { "title": "Resource Name", "type": "Video" },
              { "title": "Resource Name", "type": "Article" }
            ]
          }
        ]
      }
      
      Make the roadmap specific to the role. Include 2-4 topics per week and 1-2 high-quality resources (Docs, Videos, or Courses).
      If the timeline is "1 Month", generate 4 weeks. If "3 Months", generate 12 weeks.
    `;


        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
                "X-Title": "GradGuide AI",
            },
            body: JSON.stringify({
                "model": process.env.OPENROUTER_MODEL || "google/gemini-2.0-flash-exp:free",
                "messages": [
                    {
                        "role": "system",
                        "content": "You are a helpful career mentor. You respond with raw JSON only. Do not wrap code in backticks."
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                "temperature": 0.7,
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("OpenRouter Error:", errorData);
            return NextResponse.json({ error: "Failed to generate roadmap", details: errorData }, { status: 500 });
        }

        const data = await response.json();
        let content = data.choices[0].message.content.trim();

        // Cleanup markdown code blocks if present
        content = content.replace(/^```json/, '').replace(/^```/, '').replace(/```$/, '');

        const roadmap = JSON.parse(content);

        return NextResponse.json(roadmap);

    } catch (error) {
        console.error("API Route Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
