type NavLinkItemType = {
    href: string;
    label: string
}

type NavLinksType = NavLinkItemType[];

export const navLinks: NavLinksType = [
    { href: "#about", label: "درباره برسان" },
    { href: "#how-it-works", label: "چطور کار می‌کند؟" },
    { href: "#join", label: "همراه ما شوید" },
    { href: "#categories", label: "گروه کالاها" },
  ];