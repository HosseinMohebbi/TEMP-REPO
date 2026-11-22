type ResultModalProps = {
  message?: string;
};

const ResultModal = ({
  message = "محصول با موفقیت ثبت شد.",
}: ResultModalProps) => {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand-soft text-brand">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-7"
            aria-hidden
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <div className="flex flex-col gap-1.5">
          <p className="text-lg font-bold text-foreground">{message}</p>
          <p className="text-sm text-muted">
            می‌توانید محصول جدیدی ثبت کنید یا به بخش‌های دیگر پنل بروید.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultModal;
