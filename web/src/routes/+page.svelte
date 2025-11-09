<script lang="ts">
	import Card from "$lib/components/Card.svelte";
	import { CardType } from "$lib/card";

	const allCardTypes = CardType.getAll();

	// collect all slot kinds
	const slotSet = new Set<string>();

	// per-kind accumulation
	const kindsStats: Record<
		string,
		{ cards: number; types: number, slots: Record<string, number> }
	> = {};

	let totalCards = 0;

	for (const cardType of allCardTypes) {
		const count = cardType.count;
		totalCards += count;

		const kind = cardType.kind;
		if (!kindsStats[kind]) kindsStats[kind] = { cards: 0, types: 0, slots: {} };
		kindsStats[kind].cards += count;
		kindsStats[kind].types += 1;

		for (const slot of cardType.slots) {
			slotSet.add(slot);
			kindsStats[kind].slots[slot] =
				(kindsStats[kind].slots[slot] || 0) + count;
		}
	}

	const slotKinds = Array.from(slotSet).sort();

	// overall slots totals
	const overallSlots: Record<string, number> = {};
	for (const s of slotKinds) overallSlots[s] = 0;
	for (const cardType of allCardTypes) {
		const count = cardType.count;
		for (const slot of cardType.slots) {
			overallSlots[slot] = (overallSlots[slot] || 0) + count;
		}
	}

	const kinds = Object.keys(kindsStats).sort();

	// random draw
	const draw = Array.from({ length: 8 }, () => CardType.random());
</script>

<h1>Card set statistics</h1>

<div class="stats-table-wrap">
	<table class="stats-table">
		<thead>
			<tr>
				<th>Category</th>
				<th>Total cards</th>
				<th>Total types</th>
				{#each slotKinds as s}
					<th>{s} Slots</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><strong>All</strong></td>
				<td>{totalCards}</td>
				<td>{allCardTypes.length}</td>
				{#each slotKinds as s}
					<td>{overallSlots[s] ?? 0}</td>
				{/each}
			</tr>

			{#each kinds as k}
				<tr>
					<td>{k}</td>
					<td>{kindsStats[k].cards}</td>
					<td>{kindsStats[k].types}</td>
					{#each slotKinds as s}
						<td>{kindsStats[k].slots[s] ?? 0}</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<h1>Random draw</h1>

	<div class="cards-grid">
{#each draw as cardType}
	<Card {cardType} />
{/each}
</div>

<style>
	h1 {
		margin: 0 0 1rem 0;
	}
	.stats-table-wrap {
		overflow-x: auto;
	}
	.stats-table {
		border-collapse: collapse;
		width: 100%;
	}
	.stats-table th,
	.stats-table td {
		border: 1px solid #ccc;
		padding: 0.5rem 0.75rem;
		text-align: left;
	}
	.stats-table thead th {
		background: #f6f6f6;
		font-weight: 600;
	}
	.stats-table tbody tr:nth-child(even) {
		background: #fafafa;
	}
	.cards-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, 2.74in);
		gap: 0.5in;
		margin: 1in;
	}
</style>
