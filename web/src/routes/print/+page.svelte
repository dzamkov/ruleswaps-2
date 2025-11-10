<script lang="ts">
	import Card from "$lib/components/Card.svelte";
	import { CardKind, CardType } from "$lib/card";
	import TextSlot from "$lib/components/TextSlot.svelte";
	import CardIcon from "$lib/components/CardIcon.svelte";
	import CoinIcon from "$lib/components/CoinIcon.svelte";

	// Get all card types
	const cards = CardType.getAllWithMultiples();
</script>

<svelte:head>
	<title>Ruleswaps Printable</title>
</svelte:head>

<main class="print-container">
	<div class="constitution">
		<div class="constitution-left">
			<h1>The Constitution</h1>
			<hr />
			<h2>X. General Provisions</h2>
			<p>
				Prior to the start of the 1st round, each player draws <CardIcon
					amount={4}
				/>
				and collects <CoinIcon amount={20} />. A temporary Speaker is
				chosen arbitrarily.
			</p>
			<p>
				A player will <b>win</b> immediately if they draw the last <CardIcon
				/> from the deck or if they possess <CoinIcon
					amount={100}
				/> at any point
			</p>
			<hr />
			<h2>1. Election of the Speaker</h2>
			<p>
				The previous Speaker shall select a new Speaker according to <b
					>Line A</b
				>. This player becomes the Speaker for the remainder of the
				round
			</p>
			<p class="line">
				<b>Line A:</b>
				<TextSlot kind={CardKind.Player} />
			</p>
			<hr />
			<h2>2. Introduction of Business</h2>
			<p>
				Everyone draws <CardIcon amount={2} />. The Speaker shall
				perform introductory tasks as given by <b>Line B</b> and
				<b>Line C</b>
			</p>
			<p class="line">
				<b>Line B:</b>
				<TextSlot kind={CardKind.Action} />
			</p>
			<p class="line">
				<b>Line C:</b>
				<TextSlot kind={CardKind.Action} />
			</p>
		</div>
		<div class="constitution-right">
			<hr />
			<h2>3. Motions on the Floor</h2>
			<p>
				Starting from the Speaker and going clockwise, each player shall
				have the opportunity to perform one of the following:
			</p>
			<ul>
				<li>
					Play an Action from your hand. Afterwards, discard all cards
					used in the action
				</li>
				<li>
					Propose a revision to the Constitution. Evaluate <b
						>Line D</b
					>
					to determine whether the revision is accepted. If so, the revision
					takes effect and you gain <CoinIcon amount={5} /> for each
					<CardIcon /> added. Otherwise, the Constitution is reverted and
					your cards are returned to you
				</li>
			</ul>
			<p>
				Players must discard down to <CardIcon amount={10} /> at the end
				of their turn
			</p>
			<p class="line">
				<b>Line D:</b>
				<TextSlot kind={CardKind.Condition} />
			</p>
			<hr />
			<h2>4. Judgment of Victory</h2>
			<p>
				The Speaker may chose to select a Nominee according to <b
					>Line E</b
				>. If it is round 6 or later, they must do so. Once selected,
				the Nominee evaluates <b>Line F</b>. If this is satisfied, they
				are declared the <b>winner</b>. On round 10, the Nominee
				<b>wins</b> automatically
			</p>
			<p class="line">
				<b>Line E:</b>
				<TextSlot kind={CardKind.Player} />
			</p>
			<p class="line">
				<b>Line F:</b>
				<TextSlot kind={CardKind.Condition} />
			</p>
		</div>
	</div>

	<div class="cards-grid">
		{#each cards as cardType}
			<Card {cardType} />
		{/each}
	</div>
</main>

<style>
	:global(html),
	:global(body) {
		margin: 0;
		padding: 0;
		height: 100%;
	}

	@media print {
		:global(body) {
			print-color-adjust: exact;
		}
	}

	h2,
	p {
		margin: 6pt;
	}

	hr {
		margin-top: 16pt;
		margin-bottom: 8pt;
	}

	.constitution {
		position: relative;
		display: flex;
		flex-direction: row;
		align-items: stretch;
		width: 100%;
		break-after: page;
		line-height: 1.4;
	}

	.constitution-left,
	.constitution-right {
		flex: 1;
		padding: 0.12in;
	}

	.line {
		background: #eeeeee;
		padding: 4pt 8pt;
		border-radius: 5pt;
		margin: 6pt;
	}

	.cards-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, 2.74in);
		gap: 0;
	}

	@page {
		margin: 0.5in;
		size: letter landscape;
	}
</style>
