import Link from "next/link";

const screens = [
	{ name: "Home", url: "/" },
	{ name: "Skills", url: "/skills" },
	{ name: "Projects", url: "/projects" },
];

export default function Sidebar() {
	return (
		<div className="h-screen w-fit bg-indigo-950 text-white px-10 py-4 border-r-8 border-white flex flex-col font-mono sticky top-0">
			<h2 className="w-full whitespace-nowrap font-bold text-2xl">
				Jack Greenwald
			</h2>
			<div className="flex flex-col h-full justify-center space-y-4">
				{screens.map((screen) => (
					<Link href={screen.url} className="text-xl" key={screen.name}>
						{screen.name}
					</Link>
				))}
			</div>
		</div>
	);
}
