import { scryfallLink } from './scryfallLink';

export function CardLink({ name }: { name: string }) {
  return (
    <a className="card-link" href={scryfallLink(name)} target="_blank" rel="noreferrer">
      {name}
    </a>
  );
}
