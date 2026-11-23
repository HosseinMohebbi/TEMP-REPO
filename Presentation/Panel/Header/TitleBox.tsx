import type { ReactNode } from "react";

type TitleBoxProps = {
  title: string;
  description: string;
  icon?: ReactNode;
};

const TitleBox = ({ title, description, icon }: TitleBoxProps) => {
  return (
    <section className="flex min-h-28 w-full shrink-0 items-center gap-4 rounded-2xl bg-brand px-5 py-6 text-white shadow-sm sm:min-h-32 sm:gap-5 sm:px-6 sm:py-8">
      {icon ? (
        <div className="hidden shrink-0 items-center justify-center rounded-2xl bg-white/10 p-3 sm:flex">
          {icon}
        </div>
      ) : null}
      <div className="min-w-0 flex-1">
        <h1 className="text-xl font-bold sm:text-2xl">{title}</h1>
        {description.trim() ? (
          <p className="mt-1 text-sm leading-7 text-white/80 sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
};

export default TitleBox;
