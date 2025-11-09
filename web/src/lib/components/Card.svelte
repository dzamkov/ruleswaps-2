<script lang="ts">
	import { CardKind, CardType, cardKindNames } from "$lib/card";
	import CardIcon from "./CardIcon.svelte";
	import CoinIcon from "./CoinIcon.svelte";
	import TextSlot from "./TextSlot.svelte";

	export let cardType: CardType;

	type TextElement =
		| string
		| { type: "slot"; kind: CardKind }
		| { type: "kind"; kind: CardKind }
		| { type: "coins"; amount: number | string | null }
		| { type: "cards"; amount: number | string | null };

	interface Text {
		main: TextElement[];
		parenthetical: TextElement[] | null;
		bracketed: TextElement[] | null;
	}

	function parseFull(text: string): Text {
		let parenthetical: TextElement[] | null = null;
		let bracketed: TextElement[] | null = null;
		function parseNumber(str: string): number | string {
			if (/^\d+$/.test(str)) {
				return parseInt(str, 10);
			}
			if (/^[A-G]$/.test(str)) {
				const index = str.charCodeAt(0) - 65;
				return cardType.consts[index];
			}

			// Interpret string as a variable
			return str;
		}
		function parsePart(
			start: string,
			end: string,
			text: string,
		): [TextElement[], string] {
			const elems: TextElement[] = [];
			let accum = start;
			parsing: while (true) {
				const nextBracket = text.search(/[\(\[\{\)\]\}]/);
				if (nextBracket === -1) {
					accum += text;
					break;
				}
				accum += text.slice(0, nextBracket);
				const bracket = text[nextBracket];
				switch (bracket) {
					case "{": {
						text = text.slice(nextBracket + 1);
						let endBracket = text.indexOf("}");
						if (endBracket === -1) {
							throw new Error("Unclosed command bracket");
						}
						let command = text.slice(0, endBracket);
						text = text.slice(endBracket + 1);

						// Process command
						let commandParts = command.split(/\s+/);
						switch (commandParts[0]) {
							case "number": {
								accum += parseNumber(commandParts[1]);
								break;
							}
							case "slot": {
								if (accum) {
									elems.push(accum);
									accum = "";
								}
								let kind = commandParts[1] as CardKind;
								elems.push({ type: "slot", kind });
								break;
							}
							case "coins":
							case "cards": {
								if (accum) {
									elems.push(accum);
									accum = "";
								}
								let amount: number | string | null = null;
								if (commandParts.length > 1) {
									amount = parseNumber(commandParts[1]);
								}
								elems.push({ type: commandParts[0], amount });
								break;
							}
							case "kind": {
								if (accum) {
									elems.push(accum);
									accum = "";
								}
								let kind = commandParts[1] as CardKind;
								elems.push({ type: "kind", kind });
								break;
							}
						}
						break;
					}
					case "(": {
						[parenthetical, text] = parsePart(
							"(",
							")",
							text.slice(nextBracket + 1),
						);
						if (text[0] !== ")") {
							throw new Error(
								"Unclosed parenthetical: " + cardType.id,
							);
						} else {
							text = text.slice(1);
						}
						break;
					}
					case "[": {
						[bracketed, text] = parsePart(
							"[",
							"]",
							text.slice(nextBracket + 1),
						);
						if (text[0] !== "]") {
							throw new Error("Unclosed bracketed section");
						} else {
							text = text.slice(1);
						}
						break;
					}
					default: {
						// Closing bracket - escape
						text = text.slice(nextBracket);
						break parsing;
					}
				}
			}

			// Add element for remaining text
			accum += end;
			if (accum) {
				elems.push(accum);
			}
			return [elems, text];
		}
		return {
			main: parsePart("", "", text)[0],
			parenthetical,
			bracketed,
		};
	}

	$: parsedText = parseFull(cardType.text);
</script>

<article class="card" data-kind={cardType.kind}>
	<!-- Header background that extends to outer envelope -->
	<div class="card-header-bg"></div>
	<div class="card-header-shadow"></div>

	<!-- Corner cutting guides -->
	<span class="corner-guide corner-top-left"></span>
	<span class="corner-guide corner-top-right"></span>
	<span class="corner-guide corner-bottom-left"></span>
	<span class="corner-guide corner-bottom-right"></span>

	<div class="card-inner">
		<div class="card-header">
			{cardKindNames[cardType.kind]}
		</div>

		<div class="card-body">
			<p class="card-text">
				{#each parsedText.main as element}
					{#if typeof element === "string"}
						{element}
					{:else if element.type === "slot"}
						<TextSlot kind={element.kind} />
					{:else if element.type === "kind"}
						<span class="kind-ref" data-kind={element.kind}
							>{cardKindNames[element.kind]}</span
						>
					{:else if element.type === "coins"}
						<CoinIcon amount={element.amount} />
					{:else if element.type === "cards"}
						<CardIcon amount={element.amount} />
					{/if}
				{/each}
			</p>
			{#if cardType.symbol}
				<div class="card-symbol" data-symbol={cardType.symbol}></div>
			{/if}
			{#if parsedText.parenthetical}
				<p class="card-parenthetical">
					{#each parsedText.parenthetical as element}
						{#if typeof element === "string"}
							{element}
						{:else if element.type === "slot"}
							<TextSlot kind={element.kind} />
						{:else if element.type === "kind"}
							<span class="kind-ref" data-kind={element.kind}
								>{cardKindNames[element.kind]}</span
							>
						{:else if element.type === "coins"}
							<CoinIcon amount={element.amount} />
						{:else if element.type === "cards"}
							<CardIcon amount={element.amount} />
						{/if}
					{/each}
				</p>
			{/if}
			{#if parsedText.bracketed}
				<p class="card-bracketed">
					{#each parsedText.bracketed as element}
						{#if typeof element === "string"}
							{element}
						{:else if element.type === "slot"}
							<TextSlot kind={element.kind} />
						{:else if element.type === "kind"}
							<span class="kind-ref" data-kind={element.kind}
								>{cardKindNames[element.kind]}</span
							>
						{:else if element.type === "coins"}
							<CoinIcon amount={element.amount} />
						{:else if element.type === "cards"}
							<CardIcon amount={element.amount} />
						{/if}
					{/each}
				</p>
			{/if}
		</div>
	</div>
</article>

<style>
	.card {
		position: relative;
		width: 2.74in;
		height: 3.74in;
		background: white;
		margin: 0;
		padding: 0;
		page-break-inside: avoid;
		break-inside: avoid;
	}

	.card-header-bg {
		position: relative;
		top: 0;
		left: 0;
		right: 0;
		height: 0.72in;
	}

	.card-header-shadow {
		left: 0;
		right: 0;
		height: 0.1in;
		background: linear-gradient(#aeaeae, #e4e4e4, white) no-repeat;
		border-top: 1px solid;
	}

	.card[data-kind="action"] .card-header-bg {
		background: linear-gradient(#ee7777, #ee7777 0.12in, #bb2121) no-repeat;
		border-bottom: 1px solid #ee7777;
	}

	.card[data-kind="condition"] .card-header-bg {
		background: linear-gradient(#85ce85, #85ce85 0.12in, #2e863c) no-repeat;
		border-bottom: 1px solid #85ce85;
	}

	.card[data-kind="player"] .card-header-bg {
		background: linear-gradient(#5577f1, #5577f1 0.12in, #1841bb) no-repeat;
		border-bottom: 1px solid #5577f1;
	}

	.corner-guide {
		position: absolute;
		width: 0.12in;
		height: 0.12in;
		box-sizing: border-box;
		background: white;
		border: 1px solid black;
		z-index: 1;
	}

	.corner-top-left {
		top: 0;
		left: 0;
		border-top: none;
		border-left: none;
	}

	.corner-top-right {
		top: 0;
		right: 0;
		border-top: none;
		border-right: none;
	}

	.corner-bottom-left {
		bottom: 0;
		left: 0;
		border-bottom: none;
		border-left: none;
	}

	.corner-bottom-right {
		bottom: 0;
		right: 0;
		border-bottom: none;
		border-right: none;
	}

	.card-inner {
		position: absolute;
		top: 0.12in;
		left: 0.12in;
		right: 0.12in;
		bottom: 0.12in;
		padding: 0.12in;
	}

	.card-header {
		height: 0.64in;
		font-size: 24pt;
		font-weight: bolder;
		text-align: center;
		color: rgba(255, 255, 255, 0.8);
	}

	.card-body {
		display: flex;
		flex-direction: column;
		font-size: 12pt;
		line-height: 1.6;
		text-align: center;
	}

	.card-text {
		margin: 0;
	}

	.card-parenthetical {
		margin: 0.2in 0 0 0;
		font-size: 11pt;
		line-height: 1.4;
		font-style: italic;
		color: #444;
	}

	.card-bracketed {
		margin: 0.2in 0 0 0;
		font-weight: bold;
		color: #222;
		text-align: left;
	}

	.card-symbol {
		display: flex;
		align-self: center;
		width: 1.6in;
		height: 1.6in;
	}

	.card-symbol[data-symbol="x"] {
		background: url("$lib/assets/symbol_x.png") no-repeat center / contain;
	}

	.card-symbol[data-symbol="y"] {
		background: url("$lib/assets/symbol_y.png") no-repeat center / contain;
	}

	.card-symbol[data-symbol="z"] {
		background: url("$lib/assets/symbol_z.png") no-repeat center / contain;
	}

	.kind-ref {
		font-weight: bold;
	}

	.kind-ref[data-kind="action"] {
		color: #702020;
	}

	.kind-ref[data-kind="condition"] {
		color: #006010;
	}

	.kind-ref[data-kind="player"] {
		color: #102060;
	}
</style>
