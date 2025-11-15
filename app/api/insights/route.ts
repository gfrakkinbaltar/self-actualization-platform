import { NextResponse } from 'next/server';
import { AICoach } from '@/lib/ai/coach';

// Note: This API route would typically interact with a database
// For now, we'll handle AI calls server-side but data storage is client-side
export async function POST(request: Request) {
  try {
    const { message, context } = await request.json();

    const response = await AICoach.chat(
      [{ role: 'user', content: message }],
      context
    );

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Error in AI chat:', error);
    return NextResponse.json(
      { error: 'Failed to get AI response' },
      { status: 500 }
    );
  }
}

