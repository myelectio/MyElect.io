import { ElectionCandidate, Vote } from "@/model/schema";
import {
  VotingRule,
  ElectionRound,
  ElectionResult,
  Tally,
  seededRandom,
} from "./votingengine";

const DEFAULT_SEED = "default-seed";

function computeIRVRound(
  candidates: ElectionCandidate[],
  votes: Vote[]
): Tally[] {
  const tallies = new Map<ElectionCandidate["candidate_id"], number>();
  for (const { candidate_id } of candidates) tallies.set(candidate_id, 0);

  for (const vote of votes) {
    const choice = vote.candidate_ids.find(id => tallies.has(id));
    if (choice !== undefined) {
      tallies.set(choice, tallies.get(choice)! + 1);
    }
  }

  return Array.from(tallies, ([candidate_id, count]) => ({ candidate_id, count }))
    .toSorted((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.candidate_id - b.candidate_id;
    });
}

// Recursive IRV elimination
function resolveRunoff(
  candidates: ElectionCandidate[],
  votes: Vote[],
  seats: number,
  rounds: ElectionRound[]
): ElectionCandidate["candidate_id"][] {
  if (candidates.length <= seats) {
    // If candidates ≤ seats, everyone wins
    return candidates.map(c => c.candidate_id);
  }

  const leaderboard = computeIRVRound(candidates, votes);
  const roundTallies = leaderboard.map(t => ({ ...t }));
  rounds.push({ tallies: roundTallies, runoff: false });

  // Check if someone has majority (>50%)
  const totalVotes = leaderboard.reduce((sum, t) => sum + t.count, 0);
  const majorityThreshold = totalVotes / 2;
  const confirmedWinners = leaderboard
    .filter(t => t.count > majorityThreshold)
    .map(t => t.candidate_id);

  if (confirmedWinners.length >= seats) {
    // Winner(s) found
    return confirmedWinners.slice(0, seats);
  }

  // Identify candidate(s) with fewest votes
  const minCount = leaderboard[leaderboard.length - 1].count;
  const lowestCandidates = leaderboard.filter(t => t.count === minCount);

  const openSeats = seats - confirmedWinners.length;

  // Generate tie key for lowest candidates
  const tieKey = lowestCandidates.map(t => t.candidate_id).sort().join(",");

  // Check previous rounds for repeated tie
  const repeatedTie = rounds
    .slice(0, -1)
    .some(r => {
      if (!r.runoff) return false;
      const roundTieKey = r.tallies
        .filter(t => lowestCandidates.some(l => l.candidate_id === t.candidate_id))
        .map(t => t.candidate_id)
        .sort()
        .join(",");
      return roundTieKey === tieKey;
    });

  if (repeatedTie) {
    // Secondary tiebreaker: remove random lowest candidate
    const rng = seededRandom(DEFAULT_SEED);
    const shuffled = lowestCandidates
      .map(t => t.candidate_id)
      .sort(() => rng() - 0.5);
    const eliminated = shuffled[0]; // remove one candidate
    const remainingCandidates = candidates.filter(c => c.candidate_id !== eliminated);

    return [
      ...confirmedWinners,
      ...resolveRunoff(remainingCandidates, votes, openSeats, rounds),
    ];
  }

  // Eliminate lowest candidate(s) (all tied for lowest)
  const remainingCandidates = candidates.filter(
    c => !lowestCandidates.some(l => l.candidate_id === c.candidate_id)
  );

  // Mark this round as runoff because elimination happened
  rounds[rounds.length - 1].runoff = true;

  return [
    ...confirmedWinners,
    ...resolveRunoff(remainingCandidates, votes, openSeats, rounds),
  ];
}

// IRV VotingRule
export const irv: VotingRule = {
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