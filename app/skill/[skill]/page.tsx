"use client";

import Card from "@/app/components/Card";
import data from "../../info/data.json";
import Image from "next/image";
import { useParams } from "next/navigation";

export default function SkillPage() {
	const { skill } = useParams();

	const skillData = data.skills[skill as keyof typeof data.skills];
	const projects = Object.entries(data.projects)
		.map(([name, { image, skills, description }]) => ({
			name,
			image,
			skills,
			description,
		}))
		.filter((project) => {
			return project.skills
				.map((skill) => skill.toLowerCase())
				.includes(skill as string);
		});

	if (!skillData) {
		return <div>Skill not found</div>;
	}

	return (
		<div>
			<div className="flex w-full justify-center py-10">
				<Image
					src={skillData.image}
					alt={skill as string}
					width={1000}
					height={1000}
					className="w-1/5"
				/>
			</div>
			<h1 className="text-center text-3xl capitalize font-bold">{skill}</h1>
			<hr className="my-4" />
			<div className="text-center text-xl font-semibold">Description</div>
			<div>{skillData.description}</div>
			<hr className="my-4" />
			<div className="text-center text-xl font-semibold">Related Projects</div>
			<div className="w-full flex items-start space-x-10 overflow-scroll">
				{projects.map((project) => (
					<Card
						title={project.name}
						image={project.image}
						link={`/project/${project.name}`}
						key={project.name}
					/>
				))}
			</div>
		</div>
	);
}
