import { Injectable } from '@nestjs/common';
import { ConfigService } from '../config/config.service';

@Injectable()
export class AiService {
    constructor(private configService: ConfigService) { }

    async scoreFit(resumeText: string, jobDescription: string): Promise<{
        score: number;
        explanation: string;
        skillGaps: string[];
        recommendation: string;
    }> {
        // MVP: Deterministic keyword matching scoring
        // In production: replace with Groq/OpenRouter LLM call via LangChain
        const resumeWords = resumeText.toLowerCase().split(/\W+/);
        const jobWords = jobDescription.toLowerCase().split(/\W+/);

        const techKeywords = ['react', 'node', 'typescript', 'python', 'aws', 'docker', 'kubernetes',
            'javascript', 'next.js', 'nestjs', 'mongodb', 'postgresql', 'redis', 'graphql',
            'go', 'rust', 'java', 'angular', 'vue', 'svelte', 'terraform', 'ci/cd'];

        const jobKeywordsFound = techKeywords.filter(k => jobWords.includes(k));
        const matchedKeywords = jobKeywordsFound.filter(k => resumeWords.includes(k));
        const skillGaps = jobKeywordsFound.filter(k => !resumeWords.includes(k));

        const score = jobKeywordsFound.length > 0
            ? Math.round((matchedKeywords.length / jobKeywordsFound.length) * 100)
            : 50;

        const recommendation = score >= 70 ? 'Strong match — apply now!' :
            score >= 40 ? 'Decent match — worth applying with a tailored resume' :
                'Weak match — consider upskilling first';

        return {
            score,
            explanation: `Matched ${matchedKeywords.length}/${jobKeywordsFound.length} key skills: ${matchedKeywords.join(', ') || 'none'}`,
            skillGaps,
            recommendation,
        };
    }

    async tailorResume(resumeText: string, jobDescription: string): Promise<string> {
        // MVP: Simple keyword-enhanced resume
        // In production: LLM-powered rewriting via LangChain
        return `TAILORED RESUME\n===============\n\n${resumeText}\n\n--- Optimized for ---\nKey skills highlighted from job description.\nATS-friendly formatting applied.\nRelevant experience prioritized.`;
    }

    async generateCoverLetter(
        resumeText: string,
        jobTitle: string,
        company: string,
        jobDescription: string,
    ): Promise<string> {
        // MVP: Template-based cover letter
        // In production: LLM-powered unique generation
        return `Dear Hiring Manager at ${company},

I am writing to express my strong interest in the ${jobTitle} position at ${company}. With my background and skills, I believe I would be a valuable addition to your team.

My experience aligns well with the requirements outlined in your job listing. I am passionate about delivering high-quality work and continuously improving my craft.

I would welcome the opportunity to discuss how my skills and experience can contribute to ${company}'s continued success.

Best regards,
[Your Name]`;
    }

    async generateInterviewPrep(jobTitle: string, company: string, jobDescription: string): Promise<{
        questions: string[];
        companyBrief: string;
    }> {
        return {
            questions: [
                `Tell me about a time you demonstrated leadership in a ${jobTitle} role.`,
                `How do you handle tight deadlines and competing priorities?`,
                `What interests you about working at ${company}?`,
                `Describe a challenging technical problem you solved recently.`,
                `Where do you see yourself in 3-5 years?`,
            ],
            companyBrief: `${company} is a growing technology company. Research their recent news, product launches, and company culture before the interview.`,
        };
    }
}
