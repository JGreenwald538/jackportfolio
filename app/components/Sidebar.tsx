import Link from "next/link";

const screens = [
	{ name: "Home", url: "/" },
	{ name: "Skills", url: "/skills" },
	{ name: "Projects", url: "/projects" },
];

export default function Sidebar() {
	return (
		<div className="md:h-screen md:w-fit w-full bg-indigo-950 text-white px-10 py-4 md:border-r-8 md:border-b-0 border-b-8 border-white flex flex-col font-mono md:sticky top-0">
			<h2 className="w-full whitespace-nowrap font-bold text-2xl md:text-left text-center">
				Jack Greenwald
			</h2>
			<div className="flex flex-col h-full justify-center space-y-4 md:items-start items-center">
				{screens.map((screen) => (
					<Link href={screen.url} className="text-xl" key={screen.name}>
						{screen.name}
					</Link>
				))}
			</div>
		</div>
	);
}
