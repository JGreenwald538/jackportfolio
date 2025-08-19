"use client";

import Card from "@/app/components/Card";
import data from "../../info/data.json";
import Image from "next/image";
import { useParams } from "next/navigation";

export default function ProjectPage() {
	const { project } = useParams();

	const projectData = data.projects[project as keyof typeof data.projects];

	if (!projectData) {
		return <div>Project not found</div>;
	}

	const skills = Object.entries(data.skills).map(([name, { image }]) => ({
		name,
		image,
	})).filter((skill)=> {
		return projectData.skills
			.map((skill) => skill.toLowerCase())
			.includes(skill.name);
	});

	return (
		<div>
			<div className="flex w-full justify-center py-10">
				<Image
					src={projectData.image}
					alt={project as string}
					width={1000}
					height={1000}
					className="w-1/5"
				/>
			</div>
			<h1 className="text-center text-3xl capitalize font-bold">{project}</h1>
			<hr className="my-4" />
			<div className="text-center text-xl font-semibold">Description</div>
			<div>{projectData.description}</div>
			<hr className="my-4" />
			<div className="text-center text-xl font-semibold">Related Skills</div>
			<div className="w-full flex items-start space-x-10 overflow-scroll">
				{skills.map((skill) => (
					<Card
						title={skill.name}
						image={skill.image}
						link={`/skill/${skill.name}`}
						key={skill.name}
					/>
				))}
			</div>
		</div>
	);
}
