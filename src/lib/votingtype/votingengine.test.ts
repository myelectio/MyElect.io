// votingengine.test.ts
import { describe, it, expect, vi } from "vitest";
import {
	seededRandom,
	computePluralityRound,
	runElection,
	type VotingRule,
} from "./votingengine";
import type { ElectionCandidate, Vote } from "@/model/schema";

describe("Voting Engine Utilities", () => {
	describe("seededRandom", () => {
		it("should return consistent values for the same seed", () => {
			const rng1 = seededRandom("test-seed-123");
			const rng2 = seededRandom("test-seed-123");

			expect(rng1()).toBe(rng2());
			expect(rng1()).toBe(rng2());
			expect(rng1()).toBe(rng2());
		});

		it("should return different values for different seeds", () => {
			const rng1 = seededRandom("seed-a");
			const rng2 = seededRandom("seed-b");

			expect(rng1()).not.toBe(rng2());
		});

		it("should return values between 0 and 1", () => {
			const rng = seededRandom("bounds-test");
			for (let i = 0; i < 100; i++) {
				const val = rng();
				expect(val).toBeGreaterThanOrEqual(0);
				expect(val).toBeLessThanOrEqual(1);
			}
		});
	});

	describe("computePluralityRound", () => {
		const mockCandidates: ElectionCandidate[] = [
			{
				candidate_id: 1,
				election_id: 1,
				position_id: 1,
				user_id: 101,
				candidate_manifesto: "A",
			},
			{
				candidate_id: 2,
				election_id: 1,
				position_id: 1,
				user_id: 102,
				candidate_manifesto: "B",
			},
			{
				candidate_id: 3,
				election_id: 1,
				position_id: 1,
				user_id: 103,
				candidate_manifesto: "C",
			},
		];

		it("should correctly tally valid plurality votes", () => {
			const mockVotes: Vote[] = [
				{
					vote_id: 1,
					token_hash: "h1",
					election_id: 1,
					position_id: 1,
					candidate_ids: [1],
					voted_at: new Date(),
				},
				{
					vote_id: 2,
					token_hash: "h2",
					election_id: 1,
					position_id: 1,
					candidate_ids: [1],
					voted_at: new Date(),
				},
				{
					vote_id: 3,
					token_hash: "h3",
					election_id: 1,
					position_id: 1,
					candidate_ids: [2],
					voted_at: new Date(),
				},
			];

			const result = computePluralityRound(mockCandidates, mockVotes);

			expect(result).toEqual([
				{ candidate_id: 1, count: 2 },
				{ candidate_id: 2, count: 1 },
				{ candidate_id: 3, count: 0 },
			]);
		});

		it("should ignore votes with multiple candidate IDs", () => {
			const mockVotes: Vote[] = [
				{
					vote_id: 1,
					token_hash: "h1",
					election_id: 1,
					position_id: 1,
					candidate_ids: [1],
					voted_at: new Date(),
				},
				{
					vote_id: 2,
					token_hash: "h2",
					election_id: 1,
					position_id: 1,
					candidate_ids: [1, 2],
					voted_at: new Date(),
				}, // Invalid for plurality
			];

			const result = computePluralityRound(mockCandidates, mockVotes);

			expect(result).toEqual([
				{ candidate_id: 1, count: 1 },
				{ candidate_id: 2, count: 0 },
				{ candidate_id: 3, count: 0 },
			]);
		});

		it("should ignore votes for candidates not in the candidate list", () => {
			const mockVotes: Vote[] = [
				{
					vote_id: 1,
					token_hash: "h1",
					election_id: 1,
					position_id: 1,
					candidate_ids: [999],
					voted_at: new Date(),
				},
			];

			const result = computePluralityRound(mockCandidates, mockVotes);

			// All candidates should have 0 votes
			expect(result.every((t) => t.count === 0)).toBe(true);
		});

		it("should sort ties by candidate_id in ascending order", () => {
			const mockVotes: Vote[] = [
				{
					vote_id: 1,
					token_hash: "h1",
					election_id: 1,
					position_id: 1,
					candidate_ids: [3],
					voted_at: new Date(),
				},
				{
					vote_id: 2,
					token_hash: "h2",
					election_id: 1,
					position_id: 1,
					candidate_ids: [2],
					voted_at: new Date(),
				},
				{
					vote_id: 3,
					token_hash: "h3",
					election_id: 1,
					position_id: 1,
					candidate_ids: [1],
					voted_at: new Date(),
				},
			];

			const result = computePluralityRound(mockCandidates, mockVotes);

			// Everyone has 1 vote, so it should fallback to sorting by candidate_id
			expect(result).toEqual([
				{ candidate_id: 1, count: 1 },
				{ candidate_id: 2, count: 1 },
				{ candidate_id: 3, count: 1 },
			]);
		});
	});

	describe("runElection", () => {
		it("should execute the provided strategy with correct arguments", () => {
			const mockStrategy: VotingRule = {
				computeResult: vi.fn().mockReturnValue({ winners: [1], rounds: [] }),
			};

			const candidates: ElectionCandidate[] = [];
			const votes: Vote[] = [];
			const config = { numWinners: 1 };

			const result = runElection(mockStrategy, candidates, votes, config);

			expect(mockStrategy.computeResult).toHaveBeenCalledTimes(1);
			expect(mockStrategy.computeResult).toHaveBeenCalledWith(
				candidates,
				votes,
				config,
			);
			expect(result).toEqual({ winners: [1], rounds: [] });
		});
	});
});
