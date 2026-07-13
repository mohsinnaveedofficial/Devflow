import PullsClient from "@/components/PullsClient";

function getPulls() {
  // e.g. later: const res = await fetch("https://api.example.com/pulls", { cache: "no-store" });
  return [
    { id: 284, title: "feat(auth): magic link onboarding with rate limit", repo: "atlas/api", author: "MR", status: "open", reviews: 2, checks: "passing", add: 412, del: 88, ai: "approve" },
    { id: 283, title: "fix(presence): debounce awareness broadcast", repo: "atlas/web", author: "JS", status: "draft", reviews: 0, checks: "running", add: 64, del: 12, ai: "review" },
    { id: 282, title: "chore(deps): bump tanstack-router to 1.99", repo: "atlas/web", author: "LT", status: "open", reviews: 1, checks: "passing", add: 1240, del: 980, ai: "approve" },
    { id: 281, title: "perf(docs): stream sync deltas with binary frames", repo: "atlas/docs", author: "AK", status: "merged", reviews: 3, checks: "passing", add: 305, del: 220, ai: "approve" },
    { id: 280, title: "feat(webhook): migrate signer to Ed25519", repo: "atlas/api", author: "AK", status: "open", reviews: 1, checks: "failing", add: 178, del: 64, ai: "block" },
  ];
}

export const metadata = {
  title: "Pull Requests · Atlas",
};

export default function PullsPage() {
  const pulls = getPulls();
  return <PullsClient initialPulls={pulls} />;
}