"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { assertNextAction, buildPerson } from "@/lib/records";
import { loadCompanies, loadPeople, loadRuntime, projectRoot, saveRuntime } from "@/lib/store";
import type { Activity } from "@/lib/types";

function activity(summary: string, changed: string[]): Activity {
  return {
    id: `act-${Date.now().toString(36)}`,
    at: new Date().toISOString(),
    kind: "record",
    status: "completed",
    summary,
    sources: ["Entered in the CareerAgent command center"],
    changed,
    attention: null,
  };
}

export async function setNextAction(formData: FormData): Promise<void> {
  const companyId = String(formData.get("companyId") ?? "");
  if (!/^[a-z0-9-]{2,80}$/.test(companyId)) {
    redirect("/companies?error=invalid");
  }
  const companies = loadCompanies(projectRoot());
  const company = companies.find((item) => item.id === companyId);
  if (!company) redirect("/companies?error=missing");

  let nextAction: string;
  try {
    nextAction = assertNextAction(String(formData.get("nextAction") ?? ""));
  } catch {
    redirect(`/companies/${companyId}?error=invalid`);
  }

  const root = projectRoot();
  const runtime = loadRuntime(root);
  runtime.companyPatches[companyId] = { nextAction, updatedAt: new Date().toISOString() };
  runtime.activity.push(
    activity(`Updated the next action for ${company.name}. No one was contacted.`, [
      `companies/${companyId}/nextAction`,
    ]),
  );
  saveRuntime(root, runtime);
  revalidatePath("/");
  revalidatePath("/companies");
  revalidatePath(`/companies/${companyId}`);
  revalidatePath("/briefing");
  revalidatePath("/activity");
  redirect(`/companies/${companyId}?saved=1`);
}

export async function addPerson(formData: FormData): Promise<void> {
  const root = projectRoot();
  const companies = loadCompanies(root);
  const people = loadPeople(root);
  const result = buildPerson(
    {
      name: String(formData.get("name") ?? ""),
      title: String(formData.get("title") ?? ""),
      companyId: String(formData.get("companyId") ?? ""),
      linkedinUrl: String(formData.get("linkedinUrl") ?? ""),
      relevance: String(formData.get("relevance") ?? ""),
      stage: String(formData.get("stage") ?? "identified"),
    },
    people,
    companies,
    new Date(),
  );

  if (!result.ok) {
    const params = new URLSearchParams({ error: result.error });
    if (result.duplicateId) params.set("duplicate", result.duplicateId);
    redirect(`/people?${params.toString()}`);
  }

  const runtime = loadRuntime(root);
  runtime.people.push(result.person);
  runtime.activity.push(
    activity(
      `Recorded ${result.person.name}. Connection status is not contacted. No message was sent.`,
      [`people/${result.person.id}`],
    ),
  );
  saveRuntime(root, runtime);
  revalidatePath("/people");
  revalidatePath("/pipeline");
  revalidatePath("/briefing");
  revalidatePath("/");
  revalidatePath("/activity");
  redirect(`/people?added=${encodeURIComponent(result.person.id)}`);
}
