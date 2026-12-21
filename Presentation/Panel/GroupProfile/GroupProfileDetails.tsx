import {
  Building2,
  Hash,
  IdCard,
  MapPin,
  Phone,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { GetPeopleGroupProfileServiceOutputDTO } from "@/Application/PeopleGroups/DTOs/Output/GetPeopleGroupProfileServiceOutputDTO";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type GroupProfileDetailsProps = {
  profile: GetPeopleGroupProfileServiceOutputDTO;
};

type ProfileField = {
  label: string;
  value: string;
  icon: LucideIcon;
};

function displayValue(value: string) {
  const trimmed = value.trim();
  return trimmed ? toPersianDigits(trimmed) : "—";
}

const GroupProfileDetails = ({ profile }: GroupProfileDetailsProps) => {
  const fields: ProfileField[] = [
    {
      label: "نام گروه",
      value: profile.PeopleGroupName,
      icon: Users,
    },
    {
      label: "شماره موبایل مسئول",
      value: profile.ManagerPhoneNumber,
      icon: Phone,
    },
    {
      label: "شناسه گروه",
      value: String(profile.PeopleGroupId || ""),
      icon: Hash,
    },
    {
      label: "استان",
      value: profile.Province,
      icon: MapPin,
    },
    {
      label: "نام مسئول",
      value: profile.ManagerName,
      icon: UserRound,
    },
    {
      label: "شهرستان",
      value: profile.City,
      icon: Building2,
    },
    {
      label: "کد ملی مسئول",
      value: profile.ManagerNationalId,
      icon: IdCard,
    },
  ];

  return (
    <section className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
      <h2 className="mb-2 text-base font-bold text-foreground sm:text-lg">
        مشخصات گروه
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
        {fields.map((field) => {
          const Icon = field.icon;

          return (
            <div
              key={field.label}
              className="flex items-center justify-between gap-4 border-b border-border py-3.5"
            >
              <span className="inline-flex min-w-0 items-center gap-2 text-sm text-muted">
                <Icon className="size-4 shrink-0" aria-hidden strokeWidth={1.8} />
                <span className="truncate">{field.label}</span>
              </span>
              <span className="text-sm font-semibold text-foreground">
                {displayValue(field.value)}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default GroupProfileDetails;
