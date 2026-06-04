import { isFirebaseConfigured } from "@/lib/firebase";

export function FirebaseNotice() {
  if (isFirebaseConfigured()) return null;

  return (
    <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-950 text-sm">
      <p className="font-semibold">Firebase not configured</p>
      <p className="mt-1">
        Copy <code className="text-xs bg-white px-1">.env.example</code> to{" "}
        <code className="text-xs bg-white px-1">.env.local</code>, add your
        Firebase keys, then rebuild. See <strong>FIREBASE-SETUP.md</strong>.
      </p>
    </div>
  );
}
