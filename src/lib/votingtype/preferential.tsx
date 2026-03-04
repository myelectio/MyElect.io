import { ElectionCandidate, Vote } from "@/model/schema";
import {
  VotingRule,
  ElectionRound,
  ElectionResult,
  Tally,
  seededRandom,
} from "./votingengine";

const DEFAULT_SEED = "default-seed";

type Ballot = {
  preferences: number[];
  currentIndex: number;
};

function computeQuota(totalVotes: number, seats: number): number {
  return Math.floor(totalVotes / (seats + 1)) + 1;
}

function allocateBallots(
  candidates: Set<ElectionCandidate["candidate_id"]>,
  ballots: Ballot[]
): Map<ElectionCandidate["candidate_id"], Ballot[]> {
  const allocation = new Map<ElectionCandidate["candidate_id"], Ballot[]>();
  for (const c of candidates) allocation.set(c, []);

  for (const ballot of ballots) {
    while (
      ballot.currentIndex < ballot.preferences.length &&
      !candidates.has(ballot.preferences[ballot.currentIndex])
    ) {
      ballot.currentIndex++;
    }

    if (ballot.currentIndex < ballot.preferences.length) {
      const candidate = ballot.preferences[ballot.currentIndex];
      allocation.get(candidate)?.push(ballot);
    }
  }

  return allocation;
}

function resolveCountingRound(
  candidates: Set<ElectionCandidate["candidate_id"]>,
  ballots: Ballot[],
  seats: number,
  rounds: ElectionRound[],
  confirmedWinners: ElectionCandidate["candidate_id"][] = []
): ElectionCandidate["candidate_id"][] {
  if (confirmedWinners.length >= seats) return confirmedWinners;
  if (candidates.size === 0) return confirmedWinners;

  const allocation = allocateBallots(candidates, ballots);

  const tallies: Tally[] = Array.from(allocation.entries())
    .map(([candidate_id, ballots]) => ({
      candidate_id,
      count: ballots.length,
    }))
    .toSorted((a, b) => b.count - a.count);

  rounds.push({ tallies, runoff: false });

  const totalVotes = ballots.length;
  const quota = computeQuota(totalVotes, seats);

  // 🔹 ELECTION PHASE WHEN QUOTA REACHED
  const winners = tallies.filter(t => t.count >= quota);

  if (winners.length > 0) {
    const rng = seededRandom(DEFAULT_SEED);

    for (const winner of winners) {
      confirmedWinners.push(winner.candidate_id);

      const winnerBallots = allocation.get(winner.candidate_id)!;
      const surplusVote = winner.count - quota;

      if (surplusVote > 0) {
        const shuffledVote = [...winnerBallots].sort(() => rng() - 0.5);
        const transferBallots = shuffledVote.slice(0, surplusVote);

        for (const ballot of transferBallots) {
          ballot.currentIndex++;
        }
      }

      candidates.delete(winner.candidate_id);
    }

    return resolveCountingRound(candidates, ballots, seats, rounds, confirmedWinners);
  }

  // 🔹 ELIMINATION PHASE
  const lowestVoteCount = tallies[tallies.length - 1].count;
  const lowestRankedCandidates = tallies.filter(t => t.count === lowestVoteCount);

  const candidateSet = lowestRankedCandidates.map(l => l.candidate_id).sort().join(",");

  const consecutiveTie = rounds
    .slice(0, -1)
    .some(r => {
      if (!r.runoff) return false;

      const prevCandidateSet = r.tallies
        .filter(t => lowestRankedCandidates.some(l => l.candidate_id === t.candidate_id))
        .map(t => t.candidate_id)
        .sort()
        .join(",");

      return prevCandidateSet === candidateSet;
    });

  let eliminated: ElectionCandidate["candidate_id"];

  if (lowestRankedCandidates.length > 1 && consecutiveTie) {
    // Secondary tiebreaker: deterministic seeded random
    const rng = seededRandom(DEFAULT_SEED);
    eliminated = lowestRankedCandidates
      .map(l => l.candidate_id)
      .sort(() => rng() - 0.5)[0];
  } else if (lowestRankedCandidates.length > 1) {
    rounds[rounds.length - 1].runoff = true;
    return resolveCountingRound(
      new Set(lowestRankedCandidates.map(l => l.candidate_id)),
      ballots,
      1,
      rounds,
      confirmedWinners
    );
  } else {
    eliminated = lowestRankedCandidates[0].candidate_id;
  }

  candidates.delete(eliminated);

  return resolveCountingRound(
    candidates,
    ballots,
    seats,
    rounds,
    confirmedWinners
  );
}

export const rankedChoice: VotingRule = {
  computeResult(
    candidates: ElectionCandidate[],
    votes: Vote[],
    config: { numWinners: number }
  ): ElectionResult {
    const seats = config.numWinners ?? 1;
    const rounds: ElectionRound[] = [];

    const candidateSet = new Set(
      candidates.map(c => c.candidate_id)
    );

    const ballots: Ballot[] = votes.map(v => ({
      preferences: v.candidate_ids,
      currentIndex: 0,
    }));

    const winners = resolveCountingRound(
      candidateSet,
      ballots,
      seats,
      rounds
    );

    return { winners, rounds };
  },
};

export const irv = rankedChoice; //Instant-Runoff Voting
export const stv = rankedChoice; //Single Transferable Voting