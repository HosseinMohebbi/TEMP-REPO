import { HeartHandIcon } from "@/presentation/Svgs/HeartHandIcon";

const Logo = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full mt-0 border-b border-white/20 pb-5">

    <div className="flex items-center justify-start w-[95%] gap-3">
      <span
        className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-brand"
        aria-hidden
      >
        <HeartHandIcon className="size-9" />
      </span>
      <span className="flex flex-col">
        <span className="text-4xl font-bold leading-none text-white">برسان</span>
        <span className="mt-1.5 text-xs leading-none text-white/70">
          نیکی را به مقصد برسان
        </span>
      </span>
    </div>
    </div>
  );
};

export default Logo;
