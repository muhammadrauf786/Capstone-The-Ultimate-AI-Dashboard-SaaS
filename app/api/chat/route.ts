import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

export async function POST(req: Request) {
    try {
        const { prompt } = await req.json();

        if (!prompt) {
            return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
        }

        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            // Mock Function Calling
            const normalized = prompt.toLowerCase();
            let action = "UNKNOWN";
            
            if (normalized.includes("export") || normalized.includes("download") || normalized.includes("pdf")) {
                action = "EXPORT_REPORT";
            } else if (normalized.includes("delete") || normalized.includes("remove") || normalized.includes("clear")) {
                action = "DELETE_DATA";
            } else if (normalized.includes("theme") || normalized.includes("dark") || normalized.includes("light")) {
                action = "TOGGLE_THEME";
            }

            return NextResponse.json({ action });
        }

        const systemPrompt = \`You are an AI assistant living inside a SaaS dashboard's Command Palette.
        The user will give a command. You must map it to one of the following ACTIONS:
        - EXPORT_REPORT (e.g., "export revenue", "download pdf", "get report")
        - DELETE_DATA (e.g., "delete my account", "clear metrics")
        - TOGGLE_THEME (e.g., "dark mode", "change theme")
        - UNKNOWN (if it doesn't match anything)
        
        Respond ONLY with the EXACT string of the ACTION. No quotes, no markdown.\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: prompt }
            ],
            temperature: 0,
        });

        const action = response.choices[0].message.content?.trim().toUpperCase() || 'UNKNOWN';

        return NextResponse.json({ action });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
