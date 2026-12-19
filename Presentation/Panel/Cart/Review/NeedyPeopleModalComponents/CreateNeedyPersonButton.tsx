"use client";

type CreateNeedyPersonButtonProps = {
  isEditing?: boolean;
  isSubmitting?: boolean;
  disabled?: boolean;
  onCancelEdit?: () => void;
};

export const CreateNeedyPersonButton = ({
  isEditing = false,
  isSubmitting = false,
  disabled = false,
  onCancelEdit,
}: CreateNeedyPersonButtonProps) => {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {isEditing && onCancelEdit ? (
        <button
          type="button"
          onClick={onCancelEdit}
          disabled={disabled || isSubmitting}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-brand bg-white px-5 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-70"
        >
          انصراف از ویرایش
        </button>
      ) : null}
      <button
        type="submit"
        disabled={disabled || isSubmitting}
        className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting
          ? "در حال ثبت..."
          : isEditing
            ? "ذخیره تغییرات"
            : "ثبت دریافت‌کننده"}
      </button>
    </div>
  );
};
