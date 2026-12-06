
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Kenneth Cheruiyot",
  location: "Kenya",
  goals: [
    "Become a skilled full-stack software engineer",
    "Build scalable and user-friendly web applications",
    "Master React, NestJS, TypeScript and MongoDB",
    "Collaborate with other developers on real-world projects"
  ],
  githubUrl: "https://github.com/GizKen"
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name}, and I am from ${member.location}. My goals are to ${member.goals.join(", ").toLowerCase()}. You can find me on GitHub at ${member.githubUrl}.`;
}

console.log(introduce(member));
