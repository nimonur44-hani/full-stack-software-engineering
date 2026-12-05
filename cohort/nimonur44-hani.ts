interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Nimo Nur",
    location: "Kenya",
    goals: [
        "Become a skilled full-stack software engineer",
        "Build practical software projects",
        "Improve my programming skills"
    ],
    githubUrl: "https://github.com/nimonur44-hani"
};

function introduce(member: CohortMember): string {
    return `My name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
