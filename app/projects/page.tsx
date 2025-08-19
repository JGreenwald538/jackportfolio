import data from "../info/data.json";
import Card from "../components/Card";

const projects = Object.entries(data.projects).map(([name, { image }]) => ({
	name,
	image,
}));

export default function ProjectsPage() {
	return (
		<div>
			<div className="grid grid-cols-3 justify-center items-center space-y-10">
				{projects.map((project) => (
					<div className="flex justify-center">
						<Card
							title={project.name}
							image={project.image}
							link={`/project/${project.name}`}
							key={project.name}
						/>
					</div>
				))}
			</div>
		</div>
	);
}
