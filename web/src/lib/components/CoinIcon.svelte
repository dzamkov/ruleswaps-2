<script lang="ts">
	interface Props {
		amount: number | string | null;
	}
	let { amount = null }: Props = $props();
</script>

<span class="coins-ref">{amount ?? "\u00A0"}</span>

<style>
	.coins-ref {
		font-weight: bolder;
		color: #ecffa7;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		position: relative;
		z-index: 0;
		width: 18pt;
	}

	.coins-ref::before {
		content: "";
		position: absolute;
		z-index: -1;
		background: url("$lib/assets/coin.png") no-repeat center / contain;
		width: 20pt;
		height: 20pt;
	}
</style>