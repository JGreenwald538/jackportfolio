"use client"

import data from "../../info/data.json";
import Image from "next/image";
import { useParams } from "next/navigation";

export default function SkillPage() {
    const { skill } = useParams();

    const skillData = data.skills[skill as keyof typeof data.skills];

    if (!skillData) {
        return <div>Skill not found</div>;
    }

    return (
        <div>
            <h1>{skill}</h1>
            <Image
                src={skillData.image}
                alt={skill as string}
                width={1000}
                height={1000}
            />
        </div>
    );
}
