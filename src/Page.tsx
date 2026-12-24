import { Text } from '@astryxdesign/core/Text';
import type { ReactNode } from 'react';
import { stripes } from './colors';

const LINKS = [
  { label: 'Score a deck', href: import.meta.env.BASE_URL },
  { label: 'Card points', href: `${import.meta.env.BASE_URL}cards/` },
  { label: 'Combos', href: `${import.meta.env.BASE_URL}combos/` },
];

/** The frame every page shares: color band, glow, navigation, title and footer. */
export function Page({
  colors,
  title,
  paintedTitle,
  intro,
  children,
}: {
  colors: string[];
  title: string;
  paintedTitle: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main className="page">
      <div className="band" style={{ background: stripes(colors) }} />
      <div className="glow">
        <div key={colors.join()} style={{ background: stripes(colors) }} />
      </div>
      <header>
        <nav>
          {LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              aria-current={href === window.location.pathname ? 'page' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <h1>
          {title}{' '}
          <span className="painted" style={{ backgroundImage: stripes(colors) }}>
            {paintedTitle}
          </span>
        </h1>
        <Text as="p" type="large">
          {intro}
        </Text>
      </header>
      {children}
      <footer>
        <Text as="p" color="secondary">
          Card names, art and the banned list come from Scryfall. Unofficial fan
          content, not approved or endorsed by Wizards of the Coast. Card art is ©
          Wizards of the Coast.
        </Text>
      </footer>
    </main>
  );
}
