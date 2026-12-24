import comboList from '../commander_combos.csv?raw';
import priceList from '../commander_point_buy.csv?raw';
import { parseCombos, parsePrices } from './score';

export const PRICES = parsePrices(priceList);
export const COMBOS = parseCombos(comboList);
