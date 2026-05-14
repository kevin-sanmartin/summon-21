import PlayerArea from "@/src/components/PlayerArea";

export default function Home() {
	return (
		<div className="flex flex-1 flex-col gap-2 p-4 bg-zinc-50">
			<PlayerArea deckSide="right" />

			<section className="flex flex-1 items-center justify-center border border-dashed border-zinc-400 rounded-md p-3 text-sm text-zinc-500">
				Board
			</section>

			<PlayerArea deckSide="left" />
		</div>
	);
}
