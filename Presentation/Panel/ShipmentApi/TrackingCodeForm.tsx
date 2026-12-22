"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SetOrderPostCodeService } from "@/Application/Orders/Services/SetOrderPostCodeService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

type TrackingCodeFormProps = {
  orderId: number;
};

const TrackingCodeForm = ({ orderId }: TrackingCodeFormProps) => {
  const router = useRouter();
  const [postCode, setPostCode] = useState("");
  const [savedPostCode, setSavedPostCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    const trimmed = postCode.trim();
    if (!trimmed) {
      setError("کد رهگیری الزامی است.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const result = await new SetOrderPostCodeService(
        new HttpClient(),
      ).SetPostCode({
        OrderId: orderId,
        PostCode: trimmed,
      });
      setSavedPostCode(result.PostCode);
      router.push("/panel/shipment-api");
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "ثبت کد رهگیری مرسوله ناموفق بود.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        void handleSubmit();
      }}
    >
      <label className="block text-sm text-muted">
        کد رهگیری مرسوله
        <input
          type="text"
          value={savedPostCode || postCode}
          onChange={(event) => setPostCode(event.target.value)}
          disabled={Boolean(savedPostCode) || isSubmitting}
          placeholder="کد رهگیری مرسوله را وارد کنید"
          className="mt-2 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand disabled:bg-surface"
        />
      </label>

      <div className="rounded-xl bg-[#eef6f1] px-3.5 py-2.5 text-sm font-medium text-brand">
        {savedPostCode || "ثبت نشده"}
      </div>

      {error ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {savedPostCode ? null : (
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "در حال ثبت..." : "ثبت کد رهگیری مرسوله"}
        </button>
      )}
    </form>
  );
};

export default TrackingCodeForm;
