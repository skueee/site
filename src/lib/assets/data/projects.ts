export interface ProjectItem {
  name: string,
  description: string,
  languages: string,
  urls: {name: string, href: string}[],
}

export const projects: ProjectItem[] = [
  {
    name: "project",
    description: "Lorem Ipsum Dolor Sit Amet",
    languages: "Typescript with Sveltekit",
    urls: [
      {
        name: "Github",
        href: "https://github.com/skueee"
      },
      {
        name: "Github ig",
        href: "https://github.com/skueee"
      },
      {
        name: "Website",
        href: "https://skue.dev/"
      }
    ]
  },
  {
    name: "aaaa",
    description: "Lorem Ipsum Dolor Sit Amet",
    languages: "Typescript with Sveltekit",
    urls: [
      {
        name: "Github",
        href: "https://github.com/skueee"
      }
    ]
  }
]
