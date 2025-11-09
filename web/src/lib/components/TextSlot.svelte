<script lang="ts">
	import { CardKind, cardKindNames } from "$lib/card";
	interface Props {
		kind: CardKind;
	}
	let { kind }: Props = $props();
</script>

<span class="slot" data-kind={kind}>
	{cardKindNames[kind]}
</span>

<style>
	.slot {
		padding: 1pt 4pt;
		border-radius: 5pt;
		color: rgba(255, 255, 255, 0.8);
	}

	.slot[data-kind="action"] {
		background: #bb2121;
	}

	.slot[data-kind="condition"] {
		background: #2e863c;
	}

	.slot[data-kind="player"] {
		background: #1841bb;
	}
</style>
