import { Election, ElectionCandidate, Vote } from "@/model/schema";

// ---------------------------
// Types
// ---------------------------
export type Tally = {
  candidate_id: ElectionCandidate["candidate_id"];
  count: number;
};

export type ElectionRound = {
  tallies: Tally[];
  runoff?: boolean;
};

export type ElectionResult = {
  winners: ElectionCandidate["candidate_id"][];
  rounds: ElectionRound[];
};

// ---------------------------
// Voting Rule Interface
// ---------------------------
export interface VotingRule {
  computeResult(
    candidates: Election["election_candidates"],
    votes: Vote[],
    config: {
      numWinners: number;
    }
  ): ElectionResult;
}

// ---------------------------
// Utilities
// ---------------------------

// Seeded RNG for reproducible tie-breaking
export function seededRandom(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i);
  }
  return () => {
    h = Math.imul(48271, h) % 0x7fffffff;
    return h / 0x7fffffff;
  };
}

// Compute a single plurality round
export function computePluralityRound(
  candidates: ElectionCandidate[],
  votes: Vote[]
): Tally[] {
  const tallies = new Map<ElectionCandidate["candidate_id"], number>();
  for (const { candidate_id } of candidates) tallies.set(candidate_id, 0);

  for (const vote of votes) {
    if (vote.candidate_ids.length !== 1) continue;
    const id = vote.candidate_ids[0];
    if (!tallies.has(id)) continue;
    tallies.set(id, tallies.get(id)! + 1);
  }

  return Array.from(tallies, ([candidate_id, count]) => ({ candidate_id, count }))
    .toSorted((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.candidate_id - b.candidate_id;
    });
}

// ---------------------------
// Core Runner
// ---------------------------
export function runElection(
  strategy: VotingRule,
  candidates: Election["election_candidates"],
  votes: Vote[],
  config: {
    numWinners: number;
  }
): ElectionResult {
  return strategy.computeResult(candidates, votes, config);
}