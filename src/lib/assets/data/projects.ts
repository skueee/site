export interface ProjectItem {
  name: string,
  description: string,
  languages: string,
  urls: {name: string, href: string}[],
}

export const projects: ProjectItem[] = [
  {
    name: "numclick",
    description: "A clicker game for NumWorks",
    languages: "(Micro)Python on Numworks",
    urls: [
      {
        name: "Github",
        href: "https://github.com/skueee/numclick"
      }
    ]
  },
  {
    name: "noomo",
    description: "A game where you need to guess words that an LLM generates",
    languages: "Python, TypeScript",
    urls: [
      {
        name: "Github",
        href: "https://github.com/skueee/noomo"
      },
      {
        name: "Website",
        href: "https://noomo.dino.icu/"
      }
    ]
  },
  {
    name: "parole",
    description: "A TUI tool to display lyrics from the song you are currently playing",
    languages: "Python",
    urls: [
      {
        name: "Github",
        href: "https://github.com/skueee/parole"
      },
      {
        name: "PyPi",
        href: "https://pypi.org/project/parole-tui/"
      }
    ]
  },
  {
    name: "lookme",
    description: "A browser extension to see the infos of the current website",
    languages: "Javascript",
    urls: [
      {
        name: "Github",
        href: "https://github.com/skueee/lookme/"
      },
      {
        name: "Firefox Addons",
        href: "https://addons.mozilla.org/en-US/firefox/addon/lookme/"
      }
    ]
  }
]
