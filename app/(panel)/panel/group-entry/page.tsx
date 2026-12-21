import { connection } from "next/server";
import type { GetPeopleGroupProfileServiceOutputDTO } from "@/Application/PeopleGroups/DTOs/Output/GetPeopleGroupProfileServiceOutputDTO";
import { GetPeopleGroupProfileService } from "@/Application/PeopleGroups/Services/GetPeopleGroupProfileService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import GroupProfileDetails from "@/Presentation/Panel/GroupProfile/GroupProfileDetails";

export default async function GroupProfilePage() {
  await connection();

  let profile: GetPeopleGroupProfileServiceOutputDTO | null = null;
  let errorMessage: string | null = null;

  try {
    profile = await new GetPeopleGroupProfileService(new HttpServer()).Get();
  } catch (error) {
    if (typeof error === "object" && error !== null && "digest" in error) {
      throw error;
    }

    errorMessage =
      error instanceof Error ? error.message : "دریافت پروفایل گروه ناموفق بود.";
  }

  if (errorMessage || !profile) {
    return (
      <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
        {errorMessage ?? "دریافت پروفایل گروه ناموفق بود."}
      </p>
    );
  }

  return <GroupProfileDetails profile={profile} />;
}
