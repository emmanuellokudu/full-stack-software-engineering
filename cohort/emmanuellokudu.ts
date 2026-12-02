interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string; // The '?' marks this property as optional
}

const me: CohortMember = {
  name: "Your Name",
  location: "Kalobeyei, Kenya",
  goals: ["Master TypeScript", "Build full-stack web apps"],
  githubUrl: "https://github.com<your-github-username>",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(" and ")}.`;
}

console.log(introduce(me));
