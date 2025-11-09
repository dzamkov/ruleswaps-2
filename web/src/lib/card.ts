import cardDefs from '$common/cards.json';
import cardTexts from '$common/en/cards.json';

/**
 * A possible kind of card.
 */
export enum CardKind {
	Action = 'action',
	Condition = 'condition',
	Player = 'player',
}

export const cardKindNames: Record<CardKind, string> = {
	[CardKind.Action]: 'Action',
	[CardKind.Condition]: 'Condition',
	[CardKind.Player]: 'Player',
};

// Card definition data structure.
type CardDefinition = {
	count: number;
	kind: CardKind;
	slots: CardKind[];
	consts: number[];
	symbol?: string | null;
};

/**
 *  Represents a type of card.
 */
export class CardType {
	readonly id: string;
	private readonly def: CardDefinition;
	private constructor(id: string, def: CardDefinition) {
		this.id = id;
		this.def = def;
	}

	private static readonly instances = new Map<string, CardType>(
		Object.entries(cardDefs as Record<string, CardDefinition>).map(([id, def]) => [
			id,
			new CardType(id, def as CardDefinition)
		])
	);

	private static readonly instancesArray = Array.from(CardType.instances.values());

	private static readonly multiplesArray = Array.from(
		CardType.instances.values().flatMap((cardType) => Array(cardType.def.count).fill(cardType)));

	/**
	 * Gets the card type with the given identifier.
	 */
	static get(id: string): CardType | undefined {
		return CardType.instances.get(id);
	}

	/**
	 * Gets an array of all card types.
	 */
	static getAll(): CardType[] {
		return CardType.instancesArray;
	}

	/**
	 * Gets an array of all card types, with each type repeated according to the number of times
	 * it appears in the deck.
	 */
	static getAllWithMultiples(): CardType[] {
		return CardType.multiplesArray;
	}

	/**
	 * Gets a random card type, with the likelihood of each type being proportional to
	 * the number of times it appears in the deck.
	 */
	static random(): CardType {
		const index = Math.floor(Math.random() * CardType.multiplesArray.length);
		return CardType.multiplesArray[index];
	}

	/**
	 *  The number of copies of this card in the deck.
	 */
	get count(): number {
		return this.def.count;
	}

	get kind(): CardKind {
		return this.def.kind;
	}

	get slots(): CardKind[] {
		return this.def.slots;
	}

	get consts(): number[] {
		return this.def.consts;
	}

	get symbol(): string | null {
		return this.def.symbol ?? null;
	}

	get text(): string {
		return (cardTexts as Record<string, string>)[this.id] || '';
	}
}