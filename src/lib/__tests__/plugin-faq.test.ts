import { expect, it } from 'vitest';
import { buildPluginFaq, faqSchema } from '../plugin-faq';

const base = { name: 'Demo', description: 'Does a thing.', githubUrl: 'https://github.com/o/demo', wpCliCommand: 'wp plugin install x --activate' };

it('builds answers only from available data', () => {
  const minimal = buildPluginFaq(base);
  expect(minimal.map((i) => i.question)).not.toContain('What does Demo require?');
  const full = buildPluginFaq({ ...base, license: 'GPL-2.0', compatibility: { wordpress: '6.4', php: '8.2', woocommerce: '', wordpressTested: '7.1' } });
  const req = full.find((i) => i.question.includes('require'))!;
  expect(req.answer).toBe('Demo requires WordPress 6.4 or higher, PHP 8.2 or higher. It was last tested with WordPress 7.1.');
  expect(full[1].answer).toContain('GPL-2.0');
});

it('maps entries to FAQPage structured data', () => {
  const schema = faqSchema(buildPluginFaq(base));
  expect(schema['@type']).toBe('FAQPage');
  expect(schema.mainEntity[0].acceptedAnswer.text).toBe('Does a thing.');
});
