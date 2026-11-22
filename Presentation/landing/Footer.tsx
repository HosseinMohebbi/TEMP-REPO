import { footerContent } from "@/Domain/Contents/FooterContent";
import { Logo } from "@/Presentation/landing/Logo";

export function Footer() {
  return (
    <footer id="about" className="bg-footer text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8 lg:py-14">
        <div>
          <Logo variant="light" />
          <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
            {footerContent.disclaimer}
          </p>
        </div>

        {footerContent.columns.map((column) => (
          <div key={column.title}>
            <h3 className="mb-4 text-sm font-bold">{column.title}</h3>
            <ul className="space-y-2.5">
              {column.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-4 text-xs text-white/50 sm:px-6 lg:px-8">
          {footerContent.copyright}
        </p>
      </div>
    </footer>
  );
}
