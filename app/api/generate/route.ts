import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const client = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.OPENAI_API_KEY,
    });

    const { genre, mood, theme, firstLine } = await req.json();

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are a songwriter. Generate original lyrics with verse/chorus/bridge structure, vivid imagery, and singable rhythm.",
        },
        {
          role: "user",
          content: `Genre: ${genre}\nMood: ${mood}\nTheme: ${theme}\n${firstLine ? `First Line: ${firstLine}` : ""}`,
        },
      ],
      max_tokens: 1024,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
