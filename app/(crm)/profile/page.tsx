import { Card, PageTitle } from "@/components/bits";
import { loadProfile } from "@/lib/store";

export default function ProfilePage() {
  const profile = loadProfile();
  return (
    <main className="space-y-6">
      <PageTitle
        eyebrow="Résumé and profile"
        title={profile.preferredName}
        lede={profile.nameSource}
      />
      <Card>
        <h2 className="text-base font-semibold">Publishing rule</h2>
        <p className="mt-2 text-sm leading-relaxed">{profile.publishingRule}</p>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-semibold">What Alex stated</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {profile.userStatedBackground.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            Compensation preference: {profile.compensation.totalCompTarget}. {profile.compensation.constraint}
          </p>
          <p className="mt-2 text-sm text-muted">Location: {profile.locationPreference.statement}</p>
          <p className="mt-2 text-sm text-muted">{profile.currentEmployerNote}</p>
        </Card>
        <Card>
          <h2 className="text-base font-semibold">What a source supports</h2>
          <ul className="mt-3 space-y-4 text-sm">
            {profile.demonstrated.map((item) => (
              <li key={item.claim}>
                <p>{item.claim}</p>
                <p className="mt-1 text-muted">{item.source}</p>
                <p className="mt-1 text-muted">{item.withheld}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Card>
        <h2 className="text-base font-semibold">Not on file</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
          {profile.notOnFile.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>
    </main>
  );
}
