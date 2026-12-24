import { expect, test } from 'vitest';
import { lookUpCards } from '../src/scryfall';

const card = (name: string, commander = 'legal') => ({
  name,
  color_identity: ['U'],
  legalities: { commander },
});
const wait = async () => {};

test('matches split cards, accents and alternate names to the real card', async () => {
  const fetchUrl = async (url: unknown) =>
    String(url).endsWith('/collection')
      ? Response.json({
          data: [card('Fire // Ice'), card("Lim-Dûl's Vault", 'banned')],
        })
      : String(url).includes('zidane')
        ? Response.json(card('Ragavan, Nimble Pilferer'))
        : new Response('{}', { status: 404 });

  const found = await lookUpCards(
    ['Fire // Ice', "Lim-Dul's Vault", 'Zidane Tribal', 'Nonsense'],
    fetchUrl as typeof fetch,
    wait,
  );

  expect(Object.fromEntries(found)).toMatchObject({
    fire: { name: 'Fire // Ice', isBanned: false },
    "lim-dul's vault": { isBanned: true },
    'zidane tribal': { name: 'Ragavan, Nimble Pilferer' },
  });
  expect(found.has('nonsense')).toBe(false);
});

test('fails when Scryfall returns an error', async () => {
  const fetchUrl = async () => new Response('', { status: 503 });

  await expect(lookUpCards(['Island'], fetchUrl, wait)).rejects.toThrow('503');
});

test('takes the art of a two-sided card from its front', async () => {
  const front = { artist: 'Front Artist', image_uris: { art_crop: 'front.jpg' } };
  const back = { artist: 'Back Artist', image_uris: { art_crop: 'back.jpg' } };
  const fetchUrl = async () =>
    Response.json({ data: [{ ...card('Day // Night'), card_faces: [front, back] }] });

  const found = await lookUpCards(['Day // Night'], fetchUrl, wait);

  expect(found.get('day')?.art).toEqual({ url: 'front.jpg', artist: 'Front Artist' });
});
