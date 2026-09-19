/**
 * FAQ Extraction Utility
 * 
 * Extracts FAQ sections from markdown content and generates FAQPage schema.org markup
 */

export interface FAQ {
  question: string;
  answer: string;
}

/**
 * Extract FAQs from markdown/HTML content
 * 
 * Looks for pattern: **Q: question text?** followed by answer text
 * 
 * Example:
 * **Q: How does this work?**
 * Answer text here.
 * 
 * **Q: What's the cost?**
 * Answer text here.
 */
export function extractFAQsFromContent(content: string): FAQ[] {
  const faqs: FAQ[] = [];
  
  // Match **Q: ... ?** pattern
  const faqRegex = /\*\*Q: ([^*]+\?)\*\*\n(.+?)(?=\n\n\*\*Q:|$)/gs;
  let match;
  
  while ((match = faqRegex.exec(content)) !== null) {
    const question = match[1].trim();
    const answer = match[2].trim();
    
    if (question && answer) {
      faqs.push({ question, answer });
    }
  }
  
  return faqs;
}

/**
 * Alternative: Extract FAQs where each line starts with "Q: " and "A: "
 * 
 * Useful for tightly formatted FAQ sections
 */
export function extractFAQsFromQA(content: string): FAQ[] {
  const faqs: FAQ[] = [];
  const lines = content.split('\n');
  
  let currentQuestion = '';
  let currentAnswer = '';
  let inFAQ = false;
  
  for (const line of lines) {
    if (line.startsWith('**Q: ') || line.startsWith('Q: ')) {
      // Save previous Q&A if exists
      if (currentQuestion && currentAnswer) {
        faqs.push({
          question: currentQuestion,
          answer: currentAnswer
        });
      }
      
      // Extract question
      currentQuestion = line
        .replace(/^\*\*Q: /, '')
        .replace(/^Q: /, '')
        .replace(/\*\*$/, '')
        .trim();
      currentAnswer = '';
      inFAQ = true;
    } else if ((line.startsWith('**A: ') || line.startsWith('A: ') || inFAQ) && currentQuestion) {
      // Extract answer
      const answerPart = line
        .replace(/^\*\*A: /, '')
        .replace(/^A: /, '')
        .replace(/\*\*$/, '')
        .trim();
      
      if (answerPart) {
        currentAnswer += (currentAnswer ? ' ' : '') + answerPart;
      }
    }
  }
  
  // Add last Q&A
  if (currentQuestion && currentAnswer) {
    faqs.push({
      question: currentQuestion,
      answer: currentAnswer
    });
  }
  
  return faqs;
}

/**
 * Generate FAQPage schema.org JSON-LD
 */
export function generateFAQPageSchema(faqs: FAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
