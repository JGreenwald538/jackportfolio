import Link from "next/link";
import Image from "next/image";

export default function Card({
	title,
	image,
	link,
}: {
	title: string;
	image: string;
	link: string;
}) {
	return (
		<Link
			key={title}
			className="w-52 min-w-52"
			href={link}
		>
			<div className="border-2 border-white rounded-4xl py-2 px-4">
				<Image src={image} alt={title} width={1000} height={1000} />
				<div className="text-center capitalize">{title}</div>
			</div>
		</Link>
	);
}
