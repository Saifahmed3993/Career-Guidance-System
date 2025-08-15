import { GoogleGenerativeAI } from '@google/generative-ai';

// const API_KEY = 'AIzaSyBRuEcyfuVN-qJSEpYdmddPVJJ0_mfGO4o';
//const API_KEY = 'AIzaSyA-j1lC8vyADA6XBglIcklI6zWPAEbABRc';
const API_KEY = 'AIzaSyDriD3Y8_qxDPEi7GVErhTbArhm4hssz-4';
const genAI = new GoogleGenerativeAI(API_KEY);

export class GeminiCareerService {
  constructor() {
    this.model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  }

  async getCareerRecommendation(answers, language) {
    try {
      const prompt = this.buildPrompt(answers, language);
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      return this.parseResponse(text);
    } catch (error) {
      console.error('Error getting AI recommendation:', error);
      throw new Error('Failed to get career recommendation. Please try again.');
    }
  }

  buildPrompt(answers, language) {
    const currentLanguage = language || (typeof localStorage !== 'undefined' ? (localStorage.getItem('language') || 'en') : 'en');
    const userAnswers = Object.entries(answers)
      .map(([id, answer]) => `Q: ${answer.question}\nA: ${answer.selectedOption}`)
      .join('\n\n');

    return `You are an expert AI career advisor with comprehensive knowledge across ALL fields. Using the user's quiz answers below, produce a concise, structured recommendation using EXACTLY the following keys and nothing else. Do NOT use Markdown headings or extra commentary.

Important:
- Output the KEYS exactly in English as shown below
- Write the VALUES (titles, reasons, summaries, roles) in ${currentLanguage === 'ar' ? 'Arabic' : 'English'}
- Confidence Level MUST be one of: High, Medium, Low (English word)

User Answers:
${userAnswers}

Output format (use these exact labels):
Suggested Career: <career title>
Confidence Level: <High|Medium|Low>
Summary of Why It Fits: <1-2 sentence summary grounded in the answers>
Reasons:
1. <short reason tied to answers>
2. <short reason tied to answers>
3. <short reason tied to answers>
Roles: <4-6 comma-separated related role titles>`;
  }

  parseResponse(text) {
    try {
      const lines = text.split('\n').filter(line => line.trim());

      let suggestedCareer = '';
      let confidenceLevel = 'Medium';
      const reasons = [];
      let summary = '';
      const roles = [];

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();

        if (line.startsWith('Suggested Career:')) {
          suggestedCareer = line.replace('Suggested Career:', '').trim();
        }

        if (line.startsWith('Confidence Level:')) {
          const level = line.replace('Confidence Level:', '').trim().toLowerCase();
          if (level.includes('high')) confidenceLevel = 'High';
          else if (level.includes('low')) confidenceLevel = 'Low';
        }

        if (line.startsWith('Reasons:')) {
          for (let j = i + 1; j < lines.length && lines[j].match(/^\d+\./); j++) {
            reasons.push(lines[j].replace(/^\d+\.\s*/, ''));
          }
        }

        if (line.startsWith('Summary of Why It Fits:')) {
          summary = line.replace('Summary of Why It Fits:', '').trim();
          if (!summary && i + 1 < lines.length) {
            summary = lines[i + 1].trim();
          }
        }

        if (line.toLowerCase().includes('roles')) {
          const parts = line.split(':');
          if (parts.length > 1) {
            parts[1].split(',').forEach(role => roles.push(role.trim()));
          }
        }

        // Fallback: handle markdown-style headings if the model returns them
        if (!suggestedCareer && line.toLowerCase().startsWith('## recommended career')) {
          // take the next non-empty, non-heading line as the career title
          for (let k = i + 1; k < lines.length; k++) {
            const candidate = lines[k].trim();
            if (candidate && !candidate.startsWith('#')) {
              suggestedCareer = candidate.replace(/^[-*]\s*/, '').trim();
              break;
            }
          }
        }

        if (!summary && line.toLowerCase().startsWith('## why this career fits you')) {
          // accumulate a short paragraph until next heading
          const collected = [];
          for (let k = i + 1; k < lines.length; k++) {
            const candidate = lines[k].trim();
            if (!candidate || candidate.startsWith('##')) break;
            collected.push(candidate.replace(/^[-*]\s*/, ''));
          }
          if (collected.length > 0) summary = collected.join(' ');
        }
      }

      return {
        suggestedCareer: suggestedCareer || 'Career Exploration Needed',
        confidenceLevel,
        reasons: reasons.length > 0 ? reasons : ['Further exploration is recommended.'],
        summary: summary || 'Explore different options based on your profile.',
        roles
      };
    } catch (error) {
      console.error('Error parsing AI response:', error);
      return {
        suggestedCareer: 'Career Exploration Needed',
        confidenceLevel: 'Medium',
        reasons: ['Further exploration is recommended.'],
        summary: 'Explore different options based on your profile.',
        roles: []
      };
    }
  }



  async getCareerRoadmap(careerTitle, language) {
    try {
      const currentLanguage = language || (typeof localStorage !== 'undefined' ? (localStorage.getItem('language') || 'en') : 'en');
      const prompt = `You are an expert career mentor.
Create a step-by-step learning roadmap for becoming a successful ${careerTitle}, from absolute beginner to advanced.

Requirements:
- KEEP the section headings EXACTLY in English as: "## Beginner", "## Intermediate", "## Advanced"
- KEEP the section labels EXACTLY in English as: "**Topics:**" and "**Resources:**"
- Write the content (topics, resource titles, descriptions) in ${currentLanguage === 'ar' ? 'Arabic' : 'English'}
- Provide REAL, reputable resources with valid URLs (official docs, Coursera, edX, freeCodeCamp, MDN, Khan Academy, etc.)
- Prefer free, high-quality resources when possible

Format EXACTLY like this:
## Beginner
**Topics:**
1. <topic>
2. <topic>
3. <topic>

**Resources:**
1. [resource title](https://link)
2. [resource title](https://link)
3. [resource title](https://link)

## Intermediate
**Topics:**
1. <topic>
2. <topic>
3. <topic>

**Resources:**
1. [resource title](https://link)
2. [resource title](https://link)
3. [resource title](https://link)

## Advanced
**Topics:**
1. <topic>
2. <topic>
3. <topic>

**Resources:**
1. [resource title](https://link)
2. [resource title](https://link)
3. [resource title](https://link)`;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error getting roadmap:", error);
    throw new Error("Failed to get career roadmap. Please try again.");
  }
}
}

export class GeminiChatService {
  constructor() {
    this.model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  }

  async getChatResponse(userMessage, conversationHistory = []) {
    try {
      const prompt = this.buildChatPrompt(userMessage, conversationHistory);
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error getting AI chat response:', error);
      throw new Error('Failed to get response. Please try again.');
    }
  }

  buildChatPrompt(userMessage, conversationHistory) {
    const currentLanguage = typeof localStorage !== 'undefined' ? (localStorage.getItem('language') || 'en') : 'en';
    const historyText = conversationHistory
      .slice(-6)
      .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
      .join('\n');

    return `You are an expert AI career advisor and mentor with comprehensive knowledge across ALL career fields and industries. You help students and professionals discover career paths, develop skills, and navigate their professional journey.

Key Guidelines:
- Be conversational, supportive, and encouraging
- Suggest diverse career paths beyond just tech/programming
- Provide specific, actionable advice
- Include salary ranges, growth prospects, and skill requirements when relevant
- Ask follow-up questions to better understand the user's interests
- Draw from your knowledge of ALL industries: healthcare, education, arts, business, trades, sciences, etc.

Language:
- Respond in ${currentLanguage === 'ar' ? 'Arabic' : 'English'}

Previous conversation context:
${historyText}

Current user message: ${userMessage}

Provide a helpful, personalized response that addresses their question while offering valuable career insights. Keep responses concise but informative (2-4 paragraphs max).`;
  }
}

export const geminiChatService = new GeminiChatService();
export const geminiService = new GeminiCareerService();