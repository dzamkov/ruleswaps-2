<script lang="ts">
	interface Props {
		amount?: number | string | null | undefined;
	}
	let { amount = null }: Props = $props();
</script>

<span class="cards-ref">{amount ?? "\u00A0"}</span>

<style>
	.cards-ref {
		font-weight: bolder;
		color: #defff6;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		position: relative;
		z-index: 0;
		width: 16pt;
	}

	.cards-ref::before {
		content: "";
		position: absolute;
		z-index: -1;
		background: url("$lib/assets/card.png") no-repeat center / contain;
		width: 20pt;
		height: 20pt;
	}
</style>