import OpenAI from 'openai';

function getOpenAIClient() {
  return new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY || 'dummy-key-for-build',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });
}

export async function generateAdCopy(platform: string, productDescription: string, targetAudience: string) {
  const prompt = `Generate compelling ad copy for ${platform} about ${productDescription} targeting ${targetAudience}. 
  
  Return a JSON object with:
  - headline: catchy headline (max 60 characters)
  - bodyText: engaging body text (max 125 characters for ${platform})
  - hashtags: 5 relevant hashtags
  
  Make it engaging, platform-specific, and conversion-focused.`;

  try {
    const openai = getOpenAIClient();
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 300
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('No content generated');

    return JSON.parse(content);
  } catch (error) {
    console.error('Error generating ad copy:', error);
    return {
      headline: 'Discover Amazing Products',
      bodyText: 'Limited time offer - don\'t miss out!',
      hashtags: ['#trending', '#sale', '#musthave', '#limited', '#offer']
    };
  }
}

export async function generateImagePrompt(productDescription: string, style: string) {
  const prompt = `Create a detailed image generation prompt for a ${style} style social media ad featuring ${productDescription}. 
  
  The prompt should be specific, visual, and optimized for AI image generation. Include:
  - Visual style (${style})
  - Product focus
  - Social media ad layout
  - Color scheme
  - Composition details
  
  Return just the image prompt text, no JSON.`;

  try {
    const openai = getOpenAIClient();
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 200
    });

    return response.choices[0]?.message?.content || `${style} style social media ad featuring ${productDescription}`;
  } catch (error) {
    console.error('Error generating image prompt:', error);
    return `${style} style social media ad featuring ${productDescription}`;
  }
}
