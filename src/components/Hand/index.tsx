import Card from "@/src/components/Card";

const HAND_SIZE = 5;

type IProps = {};

export default function Hand(props: IProps) {
	return (
		<div className="flex items-center justify-center gap-2">
			{Array.from({ length: HAND_SIZE }).map((_, index) => (
				<Card key={index} />
			))}
		</div>
	);
}
