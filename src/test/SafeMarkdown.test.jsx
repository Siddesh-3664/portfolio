import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import SafeMarkdown from '../components/SafeMarkdown';

describe('SafeMarkdown', () => {
  it('renders user-supplied HTML as escaped text instead of markup', () => {
    const html = renderToStaticMarkup(<SafeMarkdown text={'<img src=x onerror=alert(1)>'} />);
    expect(html).not.toContain('<img');
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;');
  });

  it('renders supported bold and link formatting', () => {
    const html = renderToStaticMarkup(<SafeMarkdown text={'**Bold** [Email](mailto:test@example.com)'} />);
    expect(html).toContain('<strong>Bold</strong>');
    expect(html).toContain('href="mailto:test@example.com"');
    expect(html).toContain('rel="noopener noreferrer"');
  });

  it('preserves line breaks without injecting HTML', () => {
    const html = renderToStaticMarkup(<SafeMarkdown text={'first\nsecond'} />);
    expect(html).toContain('first<br/>second');
  });
});
