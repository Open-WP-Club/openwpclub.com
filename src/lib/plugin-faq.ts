export interface FaqItem { question: string; answer: string }

interface FaqInput {
  name: string;
  description: string;
  license?: string | null;
  githubUrl: string;
  wpCliCommand: string;
  compatibility?: ({ wordpress?: string; wordpressTested?: string; php?: string; woocommerce?: string; woocommerceTested?: string }) | null;
}

/** Build FAQ entries only from catalog data, so every answer stays true after a refresh. */
export function buildPluginFaq(input: FaqInput): FaqItem[] {
  const { name, description, license, githubUrl, wpCliCommand, compatibility: c } = input;
  const faq: FaqItem[] = [
    { question: `What is ${name}?`, answer: description.replace(/\s+/g, ' ').trim() },
    {
      question: `Is ${name} really free?`,
      answer: `Yes. ${name} is free and open source${license ? ` under the ${license} license` : ''}. Open WP Club has no premium tier, so every feature is included.`,
    },
    {
      question: `How do I install ${name}?`,
      answer: `Download the ZIP from this page and upload it under Plugins > Add New > Upload Plugin, or run "${wpCliCommand}" with WP-CLI. You can also try it first in WordPress Playground.`,
    },
  ];
  const requirements = [
    c?.wordpress && `WordPress ${c.wordpress} or higher`,
    c?.php && `PHP ${c.php} or higher`,
    c?.woocommerce && `WooCommerce ${c.woocommerce} or higher`,
  ].filter(Boolean) as string[];
  if (requirements.length) {
    const tested = [c?.wordpressTested && `WordPress ${c.wordpressTested}`, c?.woocommerceTested && `WooCommerce ${c.woocommerceTested}`].filter(Boolean);
    faq.push({
      question: `What does ${name} require?`,
      answer: `${name} requires ${requirements.join(', ')}.${tested.length ? ` It was last tested with ${tested.join(' and ')}.` : ''}`,
    });
  }
  faq.push({
    question: `How do I report a bug or request a feature for ${name}?`,
    answer: `Open an issue on the GitHub repository at ${githubUrl}/issues. Pull requests are welcome too.`,
  });
  return faq;
}

export function faqSchema(items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
  };
}
