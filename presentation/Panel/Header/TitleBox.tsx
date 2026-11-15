type TitleBoxProps = {
  title: string;
  description: string;
};

const TitleBox = ({ title, description }: TitleBoxProps) => {
  return (
    <section className="flex min-h-28 w-full shrink-0 items-center rounded-2xl bg-brand px-5 py-6 text-white shadow-sm sm:min-h-32 sm:px-6 sm:py-8">
      <div className="flex-col min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
        <h1 className="text-xl font-bold sm:text-2xl">{title}</h1>
        <p className="text-sm text-white/80 sm:text-base">{description}</p>
      </div>
    </section>
  );
};

export default TitleBox;
