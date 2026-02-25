import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { HumanMessage, SystemMessage } from '@langchain/core/messages';
import { z } from 'zod';

const model = new ChatGoogleGenerativeAI({
  modelName: 'gemini-2.0-flash',
  apiKey: process.env.GOOGLE_API_KEY,
  temperature: 0.7,
  maxOutputTokens: 2000,
});

const resumeDataSchema = z.object({
  personalInfo: z.object({
    name: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    location: z.string().optional(),
  }),
  experience: z.array(
    z.object({
      company: z.string(),
      position: z.string(),
      duration: z.string(),
      achievements: z.array(z.string()),
    })
  ),
  education: z.array(
    z.object({
      institution: z.string(),
      degree: z.string(),
      year: z.string(),
    })
  ),
  skills: z.array(z.string()),
  achievements: z.array(z.string()),
  improvements: z.array(z.string()),
  linkedInHeadline: z.string(),
  linkedInPost: z.string(),
});

export async function POST(request: Request) {
  try {
    const { resumeText } = await request.json();

    if (!resumeText) {
      return Response.json(
        { error: 'Resume text is required' },
        { status: 400 }
      );
    }

    if (!process.env.GOOGLE_API_KEY) {
      return Response.json(
        { error: 'Google API key not configured' },
        { status: 500 }
      );
    }

    const systemPrompt = `You are an expert resume and career coach with 20 years of experience. Your task is to analyze resumes and provide actionable insights for career advancement. 

When analyzing a resume:
1. Extract all personal information (name, email, phone, location)
2. Identify all work experience with dates, positions, and achievements
3. List education and certifications
4. Extract technical and soft skills
5. Identify major achievements and accomplishments
6. Suggest 3-5 specific improvements for the resume
7. Generate a compelling LinkedIn headline (max 120 characters)
8. Create a professional LinkedIn post (2-3 paragraphs) that highlights career achievements

Be specific, actionable, and encouraging. Focus on helping the person stand out to recruiters and hiring managers.`;

    const userPrompt = `Please analyze this resume and provide comprehensive insights:

RESUME CONTENT:
${resumeText}

Provide your analysis in a structured format with clear sections for each area.`;

    const response = await model.invoke([
      new SystemMessage(systemPrompt),
      new HumanMessage(userPrompt),
    ]);

    const analysisText =
      typeof response.content === 'string'
        ? response.content
        : response.content.map((c) => c.text).join('');

    // Parse the response to extract structured data
    const analysis = {
      fullAnalysis: analysisText,
      sections: extractSections(analysisText),
      tokenUsage: {
        inputTokens: 0, // LangChain doesn't always expose this directly
        outputTokens: 0,
      },
    };

    return Response.json({
      success: true,
      analysis,
      model: 'gemini-2.0-flash',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('[v0] Resume extraction error:', error);
    return Response.json(
      {
        error: 'Failed to process resume',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

function extractSections(
  text: string
): Record<string, string | string[] | Record<string, string>> {
  const sections: Record<string, string | string[] | Record<string, string>> =
    {};

  // Extract LinkedIn Headline
  const headlineMatch = text.match(
    /(?:LinkedIn Headline|Suggested LinkedIn Headline)[:\s]*["\']?([^"\'\n]+)/i
  );
  if (headlineMatch) {
    sections.linkedInHeadline = headlineMatch[1].trim();
  }

  // Extract LinkedIn Post
  const postMatch = text.match(/LinkedIn Post[:\s]*\n+([\s\S]*?)(?=\n\n|$)/i);
  if (postMatch) {
    sections.linkedInPost = postMatch[1].trim();
  }

  // Extract key achievements
  const achievementsMatch = text.match(
    /(?:Key Achievements|Achievements)[:\s]*([\s\S]*?)(?=\n\n|\nSuggestions?:|$)/i
  );
  if (achievementsMatch) {
    const achievements = achievementsMatch[1]
      .split('\n')
      .filter(
        (line) =>
          line.trim().startsWith('-') || line.trim().startsWith('•')
      )
      .map((line) => line.replace(/^[-•]\s*/, '').trim());
    if (achievements.length > 0) {
      sections.achievements = achievements;
    }
  }

  // Extract suggestions/improvements
  const suggestionsMatch = text.match(
    /(?:Suggestions?|Improvements?)[:\s]*([\s\S]*?)(?=\n\n|$)/i
  );
  if (suggestionsMatch) {
    const suggestions = suggestionsMatch[1]
      .split('\n')
      .filter(
        (line) =>
          line.trim().startsWith('-') || line.trim().startsWith('•')
      )
      .map((line) => line.replace(/^[-•]\s*/, '').trim());
    if (suggestions.length > 0) {
      sections.suggestions = suggestions;
    }
  }

  return sections;
}
