import type { ReactNode } from "react";

type StepTitleBoxProps = {
  title: string;
  description?: string;
  icon: ReactNode;
};

const StepTitleBox = ({ title, description, icon }: StepTitleBoxProps) => {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
        {icon}
      </span>
      <div>
        <p className="text-base font-bold text-foreground">{title}</p>
        {description ? (
          <p className="mt-0.5 text-sm text-muted">{description}</p>
        ) : null}
      </div>
    </div>
  );
};

export default StepTitleBox;
