import { serialize } from "@/app/lib/format";
import prisma from "@/app/lib/prisma";
import type { FAQResult } from "@/app/lib/agent/types";

const FAQ_STOP_WORDS = new Set([
  "a",
  "an",
  "are",
  "can",
  "do",
  "how",
  "i",
  "is",
  "my",
  "the",
  "what",
  "your",
]);

function getFAQTerms(query: string): string[] {
  return [
    ...new Set(
      query
        .toLowerCase()
        .split(/[^\p{L}\p{N}]+/u)
        .filter((term) => term.length > 1 && !FAQ_STOP_WORDS.has(term))
    ),
  ].slice(0, 8);
}

export async function searchFAQ(
  query: string,
  limit = 5
): Promise<FAQResult[]> {
  const terms = getFAQTerms(query);

  const faqs = await prisma.fAQ.findMany({
    where:
      terms.length > 0
        ? {
            OR: terms.flatMap((term) => [
              { category: { contains: term, mode: "insensitive" as const } },
              { question: { contains: term, mode: "insensitive" as const } },
              { answer: { contains: term, mode: "insensitive" as const } },
              { keywords: { contains: term, mode: "insensitive" as const } },
            ]),
          }
        : undefined,
    select: {
      id: true,
      category: true,
      question: true,
      answer: true,
      keywords: true,
    },
    take: 30,
  });

  const scored = faqs
    .map((faq) => {
      const category = faq.category.toLowerCase();
      const question = faq.question.toLowerCase();
      const answer = faq.answer.toLowerCase();
      const keywords = faq.keywords?.toLowerCase() ?? "";
      const score = terms.reduce(
        (total, term) =>
          total +
          (question.includes(term) ? 5 : 0) +
          (keywords.includes(term) ? 4 : 0) +
          (category.includes(term) ? 3 : 0) +
          (answer.includes(term) ? 1 : 0),
        0
      );

      return { faq, score };
    })
    .sort((left, right) => right.score - left.score)
    .slice(0, Math.min(Math.max(limit, 1), 10))
    .map(({ faq }) => ({
      id: faq.id,
      category: faq.category,
      question: faq.question,
      answer: faq.answer,
    }));

  return serialize<FAQResult[]>(scored);
}
