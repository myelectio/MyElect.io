import { hc, type InferResponseType } from "hono/client";
import type * as _$hono_hono_base0 from "hono/hono-base";
import type * as _$hono_types0 from "hono/types";
import type * as _$zod from "zod";

export type ElectionStatus = "ACTIVE" | "PENDING" | "ENDED";

type AppType = _$hono_hono_base0.HonoBase<
	object,
	| _$hono_types0.MergeSchemaPath<
			| ({
					"/": {
						$get: {
							input: {
								query: {
									as?: "MEMBER" | "ADMIN";
								};
							};
							output: {
								success: true;
								data: {
									id: number & _$zod.$brand<"ClubId">;
									name: string;
									shortName: string;
									category: string;
									status: "ACTIVE" | "INACTIVE";
									logoURL?: string | null | undefined;
								}[];
							};
							outputFormat: "json";
							status: 200;
						};
					};
			  } & {
					"/:clubId": {
						$get:
							| {
									input: {
										param: {
											clubId: string;
										};
									};
									output: {
										success: true;
										data: {
											id: number & _$zod.$brand<"ClubId">;
											name: string;
											shortName: string;
											category: string;
											status: "ACTIVE" | "INACTIVE";
											logoURL?: string | null | undefined;
										};
									};
									outputFormat: "json";
									status: 200;
							  }
							| {
									input: {
										param: {
											clubId: string;
										};
									};
									output: {
										success: false;
										error: {
											message: string;
										};
									};
									outputFormat: "json";
									status: 404;
							  };
					};
			  } & {
					"/:clubId/members/:userId": {
						$get:
							| {
									input: {
										param: {
											clubId: string;
											userId: string;
										};
									};
									output: {
										success: true;
										data: {
											role: "MEMBER" | "ADMIN";
											user: {
												id: number & _$zod.$brand<"UserId">;
												email: string;
												firstName: string;
												lastName: string;
											};
										};
									};
									outputFormat: "json";
									status: 200;
							  }
							| {
									input: {
										param: {
											clubId: string;
											userId: string;
										};
									};
									output: {
										success: false;
										error: {
											message: string;
										};
									};
									outputFormat: "json";
									status: 404;
							  };
					};
			  } & {
					"/:clubId/members/:userId": {
						$patch:
							| {
									input: {
										param: {
											clubId: string;
											userId: string;
										};
									} & {
										json: {
											role?: "MEMBER" | "ADMIN" | undefined;
										};
									};
									output: {
										success: true;
										data: {
											clubId: number & _$zod.$brand<"ClubId">;
											userId: number & _$zod.$brand<"UserId">;
											role: "MEMBER" | "ADMIN";
										};
									};
									outputFormat: "json";
									status: 200;
							  }
							| {
									input: {
										param: {
											clubId: string;
											userId: string;
										};
									} & {
										json: {
											role?: "MEMBER" | "ADMIN" | undefined;
										};
									};
									output: {
										success: false;
										error: {
											message: string;
										};
									};
									outputFormat: "json";
									status: 404;
							  };
					};
			  } & {
					"/:clubId/members/:userId": {
						$delete:
							| {
									input: {
										param: {
											clubId: string;
											userId: string;
										};
									};
									output: {
										success: true;
										data: {
											clubId: number & _$zod.$brand<"ClubId">;
											userId: number & _$zod.$brand<"UserId">;
											role: "MEMBER" | "ADMIN";
										};
									};
									outputFormat: "json";
									status: 200;
							  }
							| {
									input: {
										param: {
											clubId: string;
											userId: string;
										};
									};
									output: {
										success: false;
										error: {
											message: string;
										};
									};
									outputFormat: "json";
									status: 404;
							  };
					};
			  })
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$patch:
								| {
										input: {
											param: {
												clubId: string;
											};
										} & {
											json: {
												name?: string;
												shortName?: string;
												category?: string;
												logoURL?: string;
												status?: "ACTIVE" | "INACTIVE";
											};
										};
										output: {
											success: true;
											data: {
												id: number & _$zod.$brand<"ClubId">;
												name: string;
												shortName: string;
												category: string;
												status: "ACTIVE" | "INACTIVE";
												logoURL?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												clubId: string;
											};
										} & {
											json: {
												name?: string;
												shortName?: string;
												category?: string;
												logoURL?: string;
												status?: "ACTIVE" | "INACTIVE";
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 403;
								  }
								| {
										input: {
											param: {
												clubId: string;
											};
										} & {
											json: {
												name?: string;
												shortName?: string;
												category?: string;
												logoURL?: string;
												status?: "ACTIVE" | "INACTIVE";
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:clubId"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$get: {
								input: {
									param: {
										clubId: string;
									};
								};
								output: {
									success: true;
									data: {
										role: "MEMBER" | "ADMIN";
										user: {
											id: number & _$zod.$brand<"UserId">;
											email: string;
											firstName: string;
											lastName: string;
										};
									}[];
								};
								outputFormat: "json";
								status: 200;
							};
						};
					},
					"/:clubId/members"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											param: {
												clubId: string;
											};
										} & {
											json: {
												userId: number;
												role?: "MEMBER" | "ADMIN" | undefined;
											};
										};
										output: {
											success: true;
											data: {
												role: "MEMBER" | "ADMIN";
												user: {
													id: number & _$zod.$brand<"UserId">;
													email: string;
													firstName: string;
													lastName: string;
													isSuperAdmin: boolean;
													courseCode?: string | null | undefined;
													courseMode?: string | null | undefined;
													courseLocation?: string | null | undefined;
													courseStartDate?: string | null | undefined;
												};
											};
										};
										outputFormat: "json";
										status: 201;
								  }
								| {
										input: {
											param: {
												clubId: string;
											};
										} & {
											json: {
												userId: number;
												role?: "MEMBER" | "ADMIN" | undefined;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												clubId: string;
											};
										} & {
											json: {
												userId: number;
												role?: "MEMBER" | "ADMIN" | undefined;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  }
								| {
										input: {
											param: {
												clubId: string;
											};
										} & {
											json: {
												userId: number;
												role?: "MEMBER" | "ADMIN" | undefined;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 409;
								  };
						};
					},
					"/:clubId/members"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											param: {
												clubId: string;
											};
										} & {
											json: {
												reason: string;
											};
										};
										output: {
											success: true;
											data: {
												id: number;
												status: "PENDING" | "APPROVED" | "REJECTED";
												createdAt: string;
												updatedAt: string;
												reason: string;
												club: {
													id: number & _$zod.$brand<"ClubId">;
													name: string;
													shortName: string;
													category: string;
													status: "ACTIVE" | "INACTIVE";
													logoURL?: string | null | undefined;
												};
												resolvedById?: number | null | undefined;
												resolvedAt?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 201;
								  }
								| {
										input: {
											param: {
												clubId: string;
											};
										} & {
											json: {
												reason: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 403;
								  }
								| {
										input: {
											param: {
												clubId: string;
											};
										} & {
											json: {
												reason: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 409;
								  };
						};
					},
					"/:clubId/escalations"
			  >,
			"/clubs"
	  >
	| _$hono_types0.MergeSchemaPath<
			| ({
					"/": {
						$get: {
							input: {
								query: {
									clubId?: string;
								};
							};
							output: {
								success: true;
								data: {
									id: number & _$zod.$brand<"ElectionId">;
									createdAt: string;
									updatedAt: string;
									title: string;
									description: string;
									status: "ACTIVE" | "PENDING" | "ENDED";
									clubId: number & _$zod.$brand<"ClubId">;
									startedAt?: string | null | undefined;
									endedAt?: string | null | undefined;
								}[];
							};
							outputFormat: "json";
							status: 200;
						};
					};
			  } & {
					"/:electionId": {
						$get:
							| {
									input: {
										param: {
											electionId: string;
										};
									};
									output: {
										success: true;
										data: {
											id: number & _$zod.$brand<"ElectionId">;
											createdAt: string;
											updatedAt: string;
											title: string;
											description: string;
											status: "ACTIVE" | "PENDING" | "ENDED";
											clubId: number & _$zod.$brand<"ClubId">;
											startedAt?: string | null | undefined;
											endedAt?: string | null | undefined;
										};
									};
									outputFormat: "json";
									status: 200;
							  }
							| {
									input: {
										param: {
											electionId: string;
										};
									};
									output: {
										success: false;
										error: {
											message: string;
										};
									};
									outputFormat: "json";
									status: 404;
							  };
					};
			  })
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											json: {
												description: string;
												title: string;
												clubId: number;
												startedAt?: string | number;
												endedAt?: string | number;
											};
										};
										output: {
											success: true;
											data: {
												id: number & _$zod.$brand<"ElectionId">;
												createdAt: string;
												updatedAt: string;
												title: string;
												description: string;
												status: "ACTIVE" | "PENDING" | "ENDED";
												clubId: number & _$zod.$brand<"ClubId">;
												startedAt?: string | null | undefined;
												endedAt?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 201;
								  }
								| {
										input: {
											json: {
												description: string;
												title: string;
												clubId: number;
												startedAt?: string | number;
												endedAt?: string | number;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											json: {
												description: string;
												title: string;
												clubId: number;
												startedAt?: string | number;
												endedAt?: string | number;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$patch:
								| {
										input: {
											param: {
												electionId: string;
											};
										} & {
											json: {
												description?: string;
												title?: string;
												startedAt?: string | number;
												endedAt?: string | number;
											};
										};
										output: {
											success: true;
											data: {
												id: number & _$zod.$brand<"ElectionId">;
												createdAt: string;
												updatedAt: string;
												title: string;
												description: string;
												status: "ACTIVE" | "PENDING" | "ENDED";
												clubId: number & _$zod.$brand<"ClubId">;
												startedAt?: string | null | undefined;
												endedAt?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										} & {
											json: {
												description?: string;
												title?: string;
												startedAt?: string | number;
												endedAt?: string | number;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										} & {
											json: {
												description?: string;
												title?: string;
												startedAt?: string | number;
												endedAt?: string | number;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:electionId"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$delete:
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: true;
											data: {
												id: number & _$zod.$brand<"ElectionId">;
												createdAt: string;
												updatedAt: string;
												title: string;
												description: string;
												status: "ACTIVE" | "PENDING" | "ENDED";
												clubId: number & _$zod.$brand<"ClubId">;
												startedAt?: string | null | undefined;
												endedAt?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:electionId"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$get:
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: true;
											data: {
												algorithm: string;
												modulusLength: number;
												publicExponent: string;
												hash: string;
												publicKey: string;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:electionId/cryptography"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: true;
											data: {
												description: string;
												status: "ACTIVE" | "PENDING" | "ENDED";
												title: string;
												clubId: number & _$zod.$brand<"ClubId">;
												createdAt: string;
												updatedAt: string;
												startedAt?: string | null | undefined;
												endedAt?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:electionId/start"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: true;
											data: {
												id: number & _$zod.$brand<"ElectionId">;
												createdAt: string;
												updatedAt: string;
												title: string;
												description: string;
												status: "ACTIVE" | "PENDING" | "ENDED";
												clubId: number & _$zod.$brand<"ClubId">;
												startedAt?: string | null | undefined;
												endedAt?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:electionId/end"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$get:
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: true;
											data: {
												id: number;
												createdAt: string;
												positionId: number;
												winners: {
													resultId: number;
													positionId: number &
														_$zod.$brand<"ElectionPositionId">;
													candidateId: number &
														_$zod.$brand<"ElectionCandidateId">;
													rank: number;
												}[];
												rounds: {
													id: number;
													resultId: number;
													roundNumber: number;
													runoff: boolean;
													tallies: {
														roundId: number;
														positionId: number &
															_$zod.$brand<"ElectionPositionId">;
														candidateId: number &
															_$zod.$brand<"ElectionCandidateId">;
														count: number;
													}[];
													elliminated: {
														roundId: number;
														positionId: number &
															_$zod.$brand<"ElectionPositionId">;
														candidateId: number &
															_$zod.$brand<"ElectionCandidateId">;
													}[];
												}[];
											}[];
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 202;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:electionId/results"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$get:
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: true;
											data: {
												id: number & _$zod.$brand<"ElectionPositionId">;
												electionId: number & _$zod.$brand<"ElectionId">;
												title: string;
												winnersCount: number;
												method: "PREFERENTIAL" | "PLURALITY";
												order: number;
											}[];
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:electionId/positions"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											param: {
												electionId: string;
											};
										} & {
											json: {
												title: string;
												method?: "PREFERENTIAL" | "PLURALITY" | undefined;
												winnersCount?: number | undefined;
												order?: number | undefined;
											};
										};
										output: {
											success: true;
											data: {
												id: number & _$zod.$brand<"ElectionPositionId">;
												electionId: number & _$zod.$brand<"ElectionId">;
												title: string;
												winnersCount: number;
												method: "PREFERENTIAL" | "PLURALITY";
												order: number;
											};
										};
										outputFormat: "json";
										status: 201;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										} & {
											json: {
												title: string;
												method?: "PREFERENTIAL" | "PLURALITY" | undefined;
												winnersCount?: number | undefined;
												order?: number | undefined;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										} & {
											json: {
												title: string;
												method?: "PREFERENTIAL" | "PLURALITY" | undefined;
												winnersCount?: number | undefined;
												order?: number | undefined;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										} & {
											json: {
												title: string;
												method?: "PREFERENTIAL" | "PLURALITY" | undefined;
												winnersCount?: number | undefined;
												order?: number | undefined;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 409;
								  };
						};
					},
					"/:electionId/positions"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$patch:
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
											};
										} & {
											json: {
												method?: "PREFERENTIAL" | "PLURALITY" | undefined;
												title?: string;
												winnersCount?: number | undefined;
											};
										};
										output: {
											success: true;
											data: {
												method: "PREFERENTIAL" | "PLURALITY";
												title: string;
												winnersCount: number;
												order: number;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
											};
										} & {
											json: {
												method?: "PREFERENTIAL" | "PLURALITY" | undefined;
												title?: string;
												winnersCount?: number | undefined;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
											};
										} & {
											json: {
												method?: "PREFERENTIAL" | "PLURALITY" | undefined;
												title?: string;
												winnersCount?: number | undefined;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:electionId/positions/:positionId"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$delete:
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
											};
										};
										output: {
											success: true;
											data: {
												id: number & _$zod.$brand<"ElectionPositionId">;
												electionId: number & _$zod.$brand<"ElectionId">;
												title: string;
												winnersCount: number;
												method: "PREFERENTIAL" | "PLURALITY";
												order: number;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:electionId/positions/:positionId"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$get:
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
											};
										};
										output: {
											success: true;
											data: {
												positionId: number & _$zod.$brand<"ElectionPositionId">;
												manifesto: string;
												user: {
													id: number & _$zod.$brand<"UserId">;
													email: string;
													firstName: string;
													lastName: string;
												};
											}[];
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:electionId/positions/:positionId/candidates"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											param: {
												positionId: string;
												electionId: string;
											};
										} & {
											json: {
												userId: number;
												manifesto: string;
											};
										};
										output: {
											success: true;
											data: {
												positionId: number & _$zod.$brand<"ElectionPositionId">;
												userId: number & _$zod.$brand<"UserId">;
												manifesto: string;
											};
										};
										outputFormat: "json";
										status: 201;
								  }
								| {
										input: {
											param: {
												positionId: string;
												electionId: string;
											};
										} & {
											json: {
												userId: number;
												manifesto: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												positionId: string;
												electionId: string;
											};
										} & {
											json: {
												userId: number;
												manifesto: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 403;
								  }
								| {
										input: {
											param: {
												positionId: string;
												electionId: string;
											};
										} & {
											json: {
												userId: number;
												manifesto: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  }
								| {
										input: {
											param: {
												positionId: string;
												electionId: string;
											};
										} & {
											json: {
												userId: number;
												manifesto: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 409;
								  };
						};
					},
					"/:electionId/positions/:positionId/candidates"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$patch:
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
												userId: string;
											};
										} & {
											json: {
												manifesto?: string;
											};
										};
										output: {
											success: true;
											data: {
												positionId: number & _$zod.$brand<"ElectionPositionId">;
												userId: number & _$zod.$brand<"UserId">;
												manifesto: string;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
												userId: string;
											};
										} & {
											json: {
												manifesto?: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
												userId: string;
											};
										} & {
											json: {
												manifesto?: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:electionId/positions/:positionId/candidates/:userId"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$delete:
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
												userId: string;
											};
										};
										output: {
											success: true;
											data: {
												manifesto: string;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
												userId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
												userId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
												userId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 409;
								  };
						};
					},
					"/:electionId/positions/:positionId/candidates/:userId"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: true;
											data: {
												token: string;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 403;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 404;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 409;
								  };
						};
					},
					"/:electionId/request"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											json: {
												token: string;
												votes: {
													positionId: number;
													candidateId: number;
													preference: number;
												}[];
											};
										};
										output: {
											success: true;
											data: {
												id: number & _$zod.$brand<"BallotId">;
												createdAt: string;
												updatedAt: string;
												electionId: number & _$zod.$brand<"ElectionId">;
												sessionId: number;
											};
										};
										outputFormat: "json";
										status: 201;
								  }
								| {
										input: {
											json: {
												token: string;
												votes: {
													positionId: number;
													candidateId: number;
													preference: number;
												}[];
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											json: {
												token: string;
												votes: {
													positionId: number;
													candidateId: number;
													preference: number;
												}[];
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 401;
								  }
								| {
										input: {
											json: {
												token: string;
												votes: {
													positionId: number;
													candidateId: number;
													preference: number;
												}[];
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 409;
								  }
								| {
										input: {
											json: {
												token: string;
												votes: {
													positionId: number;
													candidateId: number;
													preference: number;
												}[];
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 500;
								  };
						};
					},
					"/:electionId/cast"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$get:
								| {
										input: {
											param: {
												electionId: string;
											};
										} & {
											query: {
												token: string;
											};
										};
										output: {
											success: true;
											data: {
												election: {
													id: number;
													title: string;
												};
												ballot: {
													id: number;
													votes: {
														positionId: number;
														candidateId: number;
														preference: number;
													}[];
												};
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										} & {
											query: {
												token: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										} & {
											query: {
												token: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 401;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										} & {
											query: {
												token: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:electionId/verify"
			  >,
			"/elections"
	  >
	| _$hono_types0.MergeSchemaPath<
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$get: {
								input: {
									query: {
										type?:
											| "ELECTION_STARTED"
											| "RESULTS_AVAILABLE"
											| "ESCALATION_APPROVED"
											| "ESCALATION_REJECTED"
											| "MEMBER_ADDED"
											| "BALLOT_CONFIRMED";
										limit?: number | undefined;
										cursor?: number;
									};
								};
								output: {
									success: true;
									data: {
										id: number & _$zod.$brand<"NotificationId">;
										createdAt: string;
										userId: number;
										type:
											| "ELECTION_STARTED"
											| "RESULTS_AVAILABLE"
											| "ESCALATION_APPROVED"
											| "ESCALATION_REJECTED"
											| "MEMBER_ADDED"
											| "BALLOT_CONFIRMED";
										title: string;
										body: string;
										metadata?: string | null | undefined;
									}[];
								};
								outputFormat: "json";
								status: 200;
							};
						};
					},
					"/"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$delete: {
								input: object;
								output: {
									success: true;
									data: {
										count: number;
									};
								};
								outputFormat: "json";
								status: 200;
							};
						};
					},
					"/"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$get:
								| {
										input: {
											param: {
												notificationId: string;
											};
										};
										output: {
											success: true;
											data: {
												id: number & _$zod.$brand<"NotificationId">;
												createdAt: string;
												userId: number;
												type:
													| "ELECTION_STARTED"
													| "RESULTS_AVAILABLE"
													| "ESCALATION_APPROVED"
													| "ESCALATION_REJECTED"
													| "MEMBER_ADDED"
													| "BALLOT_CONFIRMED";
												title: string;
												body: string;
												metadata?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												notificationId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:notificationId"
			  >
			| _$hono_types0.MergeSchemaPath<
					{
						"/": {
							$delete:
								| {
										input: {
											param: {
												notificationId: string;
											};
										};
										output: {
											success: true;
											data: {
												type:
													| "ELECTION_STARTED"
													| "RESULTS_AVAILABLE"
													| "ESCALATION_APPROVED"
													| "ESCALATION_REJECTED"
													| "MEMBER_ADDED"
													| "BALLOT_CONFIRMED";
												title: string;
												body: string;
												userId: number;
												createdAt: string;
												metadata?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												notificationId: string;
											};
										};
										output: {
											success: false;
											error: {
												message: string;
											};
										};
										outputFormat: "json";
										status: 404;
								  };
						};
					},
					"/:notificationId"
			  >,
			"/notifications"
	  >
	| _$hono_types0.MergeSchemaPath<
			_$hono_types0.MergeSchemaPath<
				{
					"/": {
						$get: {
							input: object;
							output: {
								success: true;
								data: {
									id: number & _$zod.$brand<"UserId">;
									email: string;
									firstName: string;
									lastName: string;
									isSuperAdmin: boolean;
									courseCode?: string | null | undefined;
									courseMode?: string | null | undefined;
									courseLocation?: string | null | undefined;
									courseStartDate?: string | null | undefined;
								};
							};
							outputFormat: "json";
							status: 200;
						};
					};
				},
				"/profile"
			>,
			"/settings"
	  >
	| _$hono_types0.MergeSchemaPath<
			{
				"/escalation-requests": {
					$get: {
						input: {
							query: {
								clubId?: number;
								status?: "PENDING" | "APPROVED" | "REJECTED";
							};
						};
						output: {
							success: true;
							data: {
								id: number;
								status: "PENDING" | "APPROVED" | "REJECTED";
								createdAt: string;
								updatedAt: string;
								reason: string;
								club: {
									id: number & _$zod.$brand<"ClubId">;
									name: string;
									shortName: string;
									category: string;
									status: "ACTIVE" | "INACTIVE";
									logoURL?: string | null | undefined;
								};
								resolvedBy: {
									email: string;
									firstName: string;
									lastName: string;
								} | null;
								resolvedAt?: string | null | undefined;
								user?:
									| {
											id: number & _$zod.$brand<"UserId">;
											email: string;
											firstName: string;
											lastName: string;
											isSuperAdmin: boolean;
											courseCode?: string | null | undefined;
											courseMode?: string | null | undefined;
											courseLocation?: string | null | undefined;
											courseStartDate?: string | null | undefined;
									  }
									| undefined;
							}[];
						};
						outputFormat: "json";
						status: 200;
					};
				};
			} & {
				"/escalation-requests/:escalationRequestId": {
					$get:
						| {
								input: {
									param: {
										escalationRequestId: string;
									};
								};
								output: {
									success: true;
									data: {
										id: number;
										status: "PENDING" | "APPROVED" | "REJECTED";
										createdAt: string;
										updatedAt: string;
										reason: string;
										club: {
											id: number & _$zod.$brand<"ClubId">;
											name: string;
											shortName: string;
											category: string;
											status: "ACTIVE" | "INACTIVE";
											logoURL?: string | null | undefined;
										};
										resolvedBy: {
											email: string;
											firstName: string;
											lastName: string;
										} | null;
										resolvedAt?: string | null | undefined;
										user?:
											| {
													id: number & _$zod.$brand<"UserId">;
													email: string;
													firstName: string;
													lastName: string;
													isSuperAdmin: boolean;
													courseCode?: string | null | undefined;
													courseMode?: string | null | undefined;
													courseLocation?: string | null | undefined;
													courseStartDate?: string | null | undefined;
											  }
											| undefined;
									};
								};
								outputFormat: "json";
								status: 200;
						  }
						| {
								input: {
									param: {
										escalationRequestId: string;
									};
								};
								output: {
									success: false;
									error: {
										message: string;
									};
								};
								outputFormat: "json";
								status: 404;
						  };
				};
			} & {
				"/escalation-requests/:escalationRequestId": {
					$patch:
						| {
								input: {
									param: {
										escalationRequestId: string;
									};
								} & {
									json: {
										reason?: string;
										status?: "PENDING" | "APPROVED" | "REJECTED";
									};
								};
								output: {
									success: true;
									data: {
										id: number;
										createdAt: string;
										updatedAt: string;
										clubId: number & _$zod.$brand<"ClubId">;
										userId: number & _$zod.$brand<"UserId">;
										status: "PENDING" | "APPROVED" | "REJECTED";
										reason: string;
										resolvedById?: number | null | undefined;
										resolvedAt?: string | null | undefined;
									};
								};
								outputFormat: "json";
								status: 200;
						  }
						| {
								input: {
									param: {
										escalationRequestId: string;
									};
								} & {
									json: {
										reason?: string;
										status?: "PENDING" | "APPROVED" | "REJECTED";
									};
								};
								output: {
									success: false;
									error: {
										message: string;
									};
								};
								outputFormat: "json";
								status: 403;
						  }
						| {
								input: {
									param: {
										escalationRequestId: string;
									};
								} & {
									json: {
										reason?: string;
										status?: "PENDING" | "APPROVED" | "REJECTED";
									};
								};
								output: {
									success: false;
									error: {
										message: string;
									};
								};
								outputFormat: "json";
								status: 404;
						  }
						| {
								input: {
									param: {
										escalationRequestId: string;
									};
								} & {
									json: {
										reason?: string;
										status?: "PENDING" | "APPROVED" | "REJECTED";
									};
								};
								output: {
									success: false;
									error: {
										message: string;
									};
								};
								outputFormat: "json";
								status: 409;
						  };
				};
			} & {
				"/escalation-requests/:escalationRequestId": {
					$delete:
						| {
								input: {
									param: {
										escalationRequestId: string;
									};
								};
								output: {
									success: true;
									data: {
										id: number;
										createdAt: string;
										updatedAt: string;
										clubId: number & _$zod.$brand<"ClubId">;
										userId: number & _$zod.$brand<"UserId">;
										status: "PENDING" | "APPROVED" | "REJECTED";
										reason: string;
										resolvedById?: number | null | undefined;
										resolvedAt?: string | null | undefined;
									};
								};
								outputFormat: "json";
								status: 200;
						  }
						| {
								input: {
									param: {
										escalationRequestId: string;
									};
								};
								output: {
									success: false;
									error: {
										message: string;
									};
								};
								outputFormat: "json";
								status: 403;
						  }
						| {
								input: {
									param: {
										escalationRequestId: string;
									};
								};
								output: {
									success: false;
									error: {
										message: string;
									};
								};
								outputFormat: "json";
								status: 404;
						  }
						| {
								input: {
									param: {
										escalationRequestId: string;
									};
								};
								output: {
									success: false;
									error: {
										message: string;
									};
								};
								outputFormat: "json";
								status: 409;
						  };
				};
			},
			"/"
	  >
	| _$hono_types0.MergeSchemaPath<
			{
				"/users": {
					$get:
						| {
								input: object;
								output: {
									success: true;
									data: {
										id: number & _$zod.$brand<"UserId">;
										email: string;
										firstName: string;
										lastName: string;
										clubMemberships: {
											role: "MEMBER" | "ADMIN";
											club: {
												id: number & _$zod.$brand<"ClubId">;
												name: string;
												shortName: string;
												category: string;
												status: "ACTIVE" | "INACTIVE";
												logoURL?: string | null | undefined;
											};
										}[];
										courseCode?: string | null | undefined;
										courseMode?: string | null | undefined;
										courseLocation?: string | null | undefined;
										courseStartDate?: string | null | undefined;
									}[];
								};
								outputFormat: "json";
								status: 200;
						  }
						| {
								input: object;
								output: {
									success: false;
									error: {
										message: string;
									};
								};
								outputFormat: "json";
								status: 403;
						  };
				};
			} & {
				"/users/:userId": {
					$get:
						| {
								input: {
									param: {
										userId: string;
									};
								};
								output: {
									success: true;
									data: {
										id: number & _$zod.$brand<"UserId">;
										email: string;
										firstName: string;
										lastName: string;
										clubMemberships: {
											role: "MEMBER" | "ADMIN";
											club: {
												id: number & _$zod.$brand<"ClubId">;
												name: string;
												shortName: string;
												category: string;
												status: "ACTIVE" | "INACTIVE";
												logoURL?: string | null | undefined;
											};
										}[];
										courseCode?: string | null | undefined;
										courseMode?: string | null | undefined;
										courseLocation?: string | null | undefined;
										courseStartDate?: string | null | undefined;
									};
								};
								outputFormat: "json";
								status: 200;
						  }
						| {
								input: {
									param: {
										userId: string;
									};
								};
								output: {
									success: false;
									error: {
										message: string;
									};
								};
								outputFormat: "json";
								status: 403;
						  }
						| {
								input: {
									param: {
										userId: string;
									};
								};
								output: {
									success: false;
									error: {
										message: string;
									};
								};
								outputFormat: "json";
								status: 404;
						  };
				};
			},
			"/"
	  >,
	"/",
	"*"
>;

export const createClient = hc<AppType>;

type ClientType = ReturnType<typeof createClient>;
export type Club = Extract<
	InferResponseType<ClientType["clubs"][":clubId"]["$get"]>,
	{ success: true }
>["data"];
export type ClubMembership = Extract<
	InferResponseType<
		ClientType["clubs"][":clubId"]["members"][":userId"]["$get"]
	>,
	{ success: true }
>["data"];
export type Election = Extract<
	InferResponseType<ClientType["elections"][":electionId"]["$get"]>,
	{ success: true }
>["data"];
export type ElectionPosition = Extract<
	InferResponseType<
		ClientType["elections"][":electionId"]["positions"]["$get"]
	>,
	{ success: true }
>["data"][0];
export type ElectionCandidate = Extract<
	InferResponseType<
		ClientType["elections"][":electionId"]["positions"][":positionId"]["candidates"]["$get"]
	>,
	{ success: true }
>["data"][0];
export type User = Extract<
	InferResponseType<ClientType["users"][":userId"]["$get"]>,
	{ success: true }
>["data"];

export type VotingMethod = ElectionPosition["method"];
