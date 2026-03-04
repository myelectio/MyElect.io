import { ElectionCandidate, Vote } from "@/model/schema";
import { VotingRule,
  Tally,
  ElectionRound,
  ElectionResult,
  seededRandom,
} from "./votingengine";

const DEFAULT_SEED = "default-seed";

function computePluralityRound(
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

function resolveRunoff(
  candidates: ElectionCandidate[],
  votes: Vote[],
  seats: number,
  rounds: ElectionRound[]
): ElectionCandidate["candidate_id"][] {
  const leaderboard = computePluralityRound(candidates, votes);
  const leadingCandidates = leaderboard.slice(0, seats);
  const threshold = leadingCandidates[leadingCandidates.length - 1]?.count ?? 0;

  const confirmedWinners = leadingCandidates
    .filter(t => t.count > threshold)
    .map(t => t.candidate_id);

  const contestedCandidates = leaderboard.filter(t => t.count === threshold);
  const openSeats = seats - confirmedWinners.length;

  // Check if tie affects seat boundary
  const runoffRequired = contestedCandidates.length > openSeats;

  // Push the current round
  rounds.push({ tallies: leaderboard, runoff: runoffRequired });

  // If no tie at boundary → return winners
  if (!runoffRequired) {
    return [
      ...confirmedWinners,
      ...contestedCandidates.slice(0, openSeats).map(t => t.candidate_id),
    ];
  }

  // Generate a key for the tied candidate set
  const tieGroupKey = contestedCandidates.map(t => t.candidate_id).sort().join(",");

  // Check previous rounds for repeated tie of the same candidate set
  const tieSeenPrev = rounds
    .slice(0, -1) // exclude current round
    .some(r => {
      if (!r.runoff) return false;
      const roundTieGroupKey = r.tallies
        .filter(t => contestedCandidates.some(tc => tc.candidate_id === t.candidate_id))
        .map(t => t.candidate_id)
        .sort()
        .join(",");
      return roundTieGroupKey === tieGroupKey;
    });

  if (tieSeenPrev) {
    // Secondary tiebreaker: deterministic seeded random
    const rng = seededRandom(DEFAULT_SEED);
    return [
      ...confirmedWinners,
      ...contestedCandidates
        .map(t => t.candidate_id)
        .sort(() => rng() - 0.5)
        .slice(0, openSeats),
    ];
  }

  // Runoff among tied candidates only
  const runoffCandidates = candidates.filter(c =>
    contestedCandidates.some(t => t.candidate_id === c.candidate_id)
  );

  const runoffVotes = votes.filter(v =>
    runoffCandidates.some(c => c.candidate_id === v.candidate_ids[0])
  );

  // Recursive runoff
  const runoffWinners = resolveRunoff(runoffCandidates, runoffVotes, openSeats, rounds);

  return [...confirmedWinners, ...runoffWinners];
}

export const plurality: VotingRule = {
  computeResult(
    candidates: ElectionCandidate[],
    votes: Vote[],
    config: { numWinners: number }
  ): ElectionResult {
    const seats = config.numWinners ?? 1;
    const rounds: ElectionRound[] = [];

    const winners = resolveRunoff(candidates, votes, seats, rounds);

    return { winners, rounds };
  },
};