import Deck from "@/src/components/Deck";
import Hand from "@/src/components/Hand";

type IProps = {
	deckSide: "left" | "right";
};

export default function PlayerArea({ deckSide }: IProps) {
	return (
		<section className="flex items-center gap-2 border border-dashed border-zinc-400 rounded-md p-3">
			{deckSide === "left" && <Deck />}
			<div className="flex flex-1 justify-center">
				<Hand />
			</div>
			{deckSide === "right" && <Deck />}
		</section>
	);
}
