import { expect, it } from 'vitest';
import { pluginMetaDescription, pluginTitle, truncateDescription } from '../seo';

it('truncates descriptions on a word boundary within 155 characters', () => {
  const long = 'WordPress plugin that enhances your site logo functionality by adding customizable click behaviors. Left-click directs to your homepage, while right-click leads to your specified assets page.';
  const result = truncateDescription(long);
  expect(result.length).toBeLessThanOrEqual(155);
  expect(result.endsWith('…')).toBe(true);
  expect(truncateDescription('Short text.')).toBe('Short text.');
});

it('pads very short plugin descriptions to a useful meta length', () => {
  const result = pluginMetaDescription('Bulk Rank Math tools', 'Rank Math Automation WP');
  expect(result.length).toBeGreaterThanOrEqual(70);
  expect(result.length).toBeLessThanOrEqual(155);
});

it('builds keyword-bearing titles that stay within 60 characters', () => {
  expect(pluginTitle('Phone Order Woo', ['woocommerce'])).toBe('Phone Order Woo – Free WooCommerce Plugin | Open WP Club');
  expect(pluginTitle('A Very Long Plugin Name For Woo Commerce Stores', ['woocommerce']).length).toBeLessThanOrEqual(60);
});
