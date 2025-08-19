import Image from "next/image";

import data from "../info/data.json";
import Link from "next/link";
import Card from "../components/Card";

const skills = Object.entries(data.skills).map(([name, { image }]) => ({
	name,
	image,
}));

export default function SkillsPage() {
	return (
		<div>
			<div className="grid grid-cols-3 justify-center items-center space-y-10">
				{skills.map((skill) => (
					<div className="flex justify-center">
						<Card
							title={skill.name}
							image={skill.image}
							link={`/skill/${skill.name}`}
							key={skill.name}
						/>
					</div>
				))}
			</div>
		</div>
	);
}
