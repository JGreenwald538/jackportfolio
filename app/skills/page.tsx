import Image from "next/image";

import data from "../info/data.json";
import Link from "next/link";

const skills = Object.entries(data.skills).map(([name, { image }]) => ({
	name,
	image,
}));

export default function SkillsPage() {
	return (
		<div>
			<div className="grid grid-cols-3 justify-center items-center space-y-10">
				{skills.map((skill) => (
					<Link key={skill.name} className="w-full flex justify-center" href={`/skill/${skill.name}`}>
						<div className="max-w-48">
							<Image
								src={skill.image}
								alt={skill.name}
								width={1000}
								height={1000}
							/>
							<div className="text-center">{skill.name}</div>
						</div>
					</Link>
				))}
			</div>
		</div>
	);
}
