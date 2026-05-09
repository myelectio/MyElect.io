import { hc, type InferResponseType } from "hono/client";
import type { HonoBase } from "hono/hono-base";
import type { MergeSchemaPath } from "hono/types";
import type * as z from "zod/mini";

export type ElectionStatus = "ACTIVE" | "PENDING" | "ENDED";

type AppType = HonoBase<
	object,
	| MergeSchemaPath<
			| MergeSchemaPath<
					{
						"/": {
							$get: {
								input: object;
								output: {
									id: number & z.$brand<"ClubId">;
									name: string;
									shortName: string;
									category: string;
									status: "ACTIVE" | "INACTIVE";
									logoURL?: string | null | undefined;
								}[];
								outputFormat: "json";
								status: 200;
							};
						};
					},
					"/"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$get:
								| {
										input: {
											param: {
												clubId: string;
											};
										};
										output: {
											id: number & z.$brand<"ClubId">;
											name: string;
											shortName: string;
											category: string;
											status: "ACTIVE" | "INACTIVE";
											logoURL?: string | null | undefined;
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
										output: object;
										outputFormat: string;
										status: 404;
								  };
						};
					},
					"/:clubId"
			  >
			| MergeSchemaPath<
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
											id: number & z.$brand<"ClubId">;
											name: string;
											shortName: string;
											category: string;
											status: "ACTIVE" | "INACTIVE";
											logoURL?: string | null | undefined;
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
										output: object;
										outputFormat: string;
										status: 404;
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
								  };
						};
					},
					"/:clubId"
			  >
			| MergeSchemaPath<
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
			| MergeSchemaPath<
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
										output: object;
										outputFormat: string;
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
											success: true;
											data: {
												role: "MEMBER" | "ADMIN";
												user: {
													id: number & z.$brand<"UserId">;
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
										output: object;
										outputFormat: string;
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
										output: object;
										outputFormat: string;
										status: 409;
								  };
						};
					},
					"/:clubId/members"
			  >
			| MergeSchemaPath<
					{
						"/": {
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
										output: object;
										outputFormat: string;
										status: 404;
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
											success: true;
											data: {
												clubId: number & z.$brand<"ClubId">;
												userId: number & z.$brand<"UserId">;
												role: "MEMBER" | "ADMIN";
											};
										};
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:clubId/members/:studentId"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$delete:
								| {
										input: {
											param: {
												clubId: string;
												userId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 404;
								  }
								| {
										input: {
											param: {
												clubId: string;
												userId: string;
											};
										};
										output: {
											clubId: number & z.$brand<"ClubId">;
											userId: number & z.$brand<"UserId">;
											role: "MEMBER" | "ADMIN";
										};
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:clubId/members/:studentId"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$get: {
								input: {
									query: {
										status?: "PENDING" | "APPROVED" | "REJECTED";
									};
								};
								output: {
									id: number;
									status: "PENDING" | "APPROVED" | "REJECTED";
									createdAt: string;
									updatedAt: string;
									reason: string;
									club: {
										id: number & z.$brand<"ClubId">;
										name: string;
										shortName: string;
										category: string;
										status: "ACTIVE" | "INACTIVE";
										logoURL?: string | null | undefined;
									};
									resolvedAt?: string | null | undefined;
									user?:
										| {
												id: number & z.$brand<"UserId">;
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
									resolvedBy?:
										| {
												id: number & z.$brand<"UserId">;
												email: string;
												firstName: string;
												lastName: string;
												isSuperAdmin: boolean;
												courseCode?: string | null | undefined;
												courseMode?: string | null | undefined;
												courseLocation?: string | null | undefined;
												courseStartDate?: string | null | undefined;
										  }
										| null
										| undefined;
								}[];
								outputFormat: "json";
								status: 200;
							};
						};
					},
					"/:clubId/escalations"
			  >
			| MergeSchemaPath<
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
										output: object;
										outputFormat: string;
										status: 409;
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
											id: number;
											createdAt: string;
											updatedAt: string;
											clubId: number & z.$brand<"ClubId">;
											userId: number & z.$brand<"UserId">;
											status: "PENDING" | "APPROVED" | "REJECTED";
											reason: string;
											club: {
												id: number & z.$brand<"ClubId">;
												name: string;
												shortName: string;
												category: string;
												status: "ACTIVE" | "INACTIVE";
												logoURL?: string | null | undefined;
											};
											resolvedById?: number | null | undefined;
											resolvedAt?: string | null | undefined;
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
										output: object;
										outputFormat: string;
										status: 403;
								  };
						};
					},
					"/:clubId/escalations"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											param: {
												requestId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 404;
								  }
								| {
										input: {
											param: {
												requestId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 409;
								  }
								| {
										input: {
											param: {
												requestId: string;
											};
										};
										output: {
											id: number;
											createdAt: string;
											updatedAt: string;
											clubId: number & z.$brand<"ClubId">;
											userId: number & z.$brand<"UserId">;
											status: "PENDING" | "APPROVED" | "REJECTED";
											reason: string;
											student: {
												id: number & z.$brand<"UserId">;
												email: string;
												firstName: string;
												lastName: string;
												isSuperAdmin: boolean;
												courseCode?: string | null | undefined;
												courseMode?: string | null | undefined;
												courseLocation?: string | null | undefined;
												courseStartDate?: string | null | undefined;
											};
											club: {
												id: number & z.$brand<"ClubId">;
												name: string;
												shortName: string;
												category: string;
												status: "ACTIVE" | "INACTIVE";
												logoURL?: string | null | undefined;
											};
											resolvedById?: number | null | undefined;
											resolvedAt?: string | null | undefined;
											resolvedBy?:
												| {
														id: number & z.$brand<"UserId">;
														email: string;
														firstName: string;
														lastName: string;
														isSuperAdmin: boolean;
														courseCode?: string | null | undefined;
														courseMode?: string | null | undefined;
														courseLocation?: string | null | undefined;
														courseStartDate?: string | null | undefined;
												  }
												| null
												| undefined;
										};
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:clubId/escalations/:requestId/approve"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											param: {
												requestId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 404;
								  }
								| {
										input: {
											param: {
												requestId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 409;
								  }
								| {
										input: {
											param: {
												requestId: string;
											};
										};
										output: {
											id: number;
											createdAt: string;
											updatedAt: string;
											clubId: number & z.$brand<"ClubId">;
											userId: number & z.$brand<"UserId">;
											status: "PENDING" | "APPROVED" | "REJECTED";
											reason: string;
											student: {
												id: number & z.$brand<"UserId">;
												email: string;
												firstName: string;
												lastName: string;
												isSuperAdmin: boolean;
												courseCode?: string | null | undefined;
												courseMode?: string | null | undefined;
												courseLocation?: string | null | undefined;
												courseStartDate?: string | null | undefined;
											};
											club: {
												id: number & z.$brand<"ClubId">;
												name: string;
												shortName: string;
												category: string;
												status: "ACTIVE" | "INACTIVE";
												logoURL?: string | null | undefined;
											};
											resolvedById?: number | null | undefined;
											resolvedAt?: string | null | undefined;
											resolvedBy?:
												| {
														id: number & z.$brand<"UserId">;
														email: string;
														firstName: string;
														lastName: string;
														isSuperAdmin: boolean;
														courseCode?: string | null | undefined;
														courseMode?: string | null | undefined;
														courseLocation?: string | null | undefined;
														courseStartDate?: string | null | undefined;
												  }
												| null
												| undefined;
										};
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:clubId/escalations/:requestId/reject"
			  >,
			"/clubs"
	  >
	| MergeSchemaPath<
			| MergeSchemaPath<
					{
						"/": {
							$get: {
								input: object;
								output: {
									id: number & z.$brand<"ElectionId">;
									createdAt: string;
									updatedAt: string;
									title: string;
									description: string;
									status: "ACTIVE" | "PENDING" | "ENDED";
									clubId: number & z.$brand<"ClubId">;
									startedAt?: string | null | undefined;
									endedAt?: string | null | undefined;
								}[];
								outputFormat: "json";
								status: 200;
							};
						};
					},
					"/"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											json: {
												description: string;
												title: string;
												clubId: number;
											};
										};
										output: object;
										outputFormat: string;
										status: 400;
								  }
								| {
										input: {
											json: {
												description: string;
												title: string;
												clubId: number;
											};
										};
										output: {
											success: true;
											data: {
												id: number & z.$brand<"ElectionId">;
												createdAt: string;
												updatedAt: string;
												title: string;
												description: string;
												status: "ACTIVE" | "PENDING" | "ENDED";
												clubId: number & z.$brand<"ClubId">;
												startedAt?: string | null | undefined;
												endedAt?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 201;
								  };
						};
					},
					"/"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$get:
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
											id: number & z.$brand<"ElectionId">;
											createdAt: string;
											updatedAt: string;
											title: string;
											description: string;
											status: "ACTIVE" | "PENDING" | "ENDED";
											clubId: number & z.$brand<"ClubId">;
											startedAt?: string | null | undefined;
											endedAt?: string | null | undefined;
										};
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:electionId"
			  >
			| MergeSchemaPath<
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
										} & {
											json: {
												description?: string;
												title?: string;
											};
										};
										output: object;
										outputFormat: string;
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
											};
										};
										output: {
											success: true;
											data: {
												id: number & z.$brand<"ElectionId">;
												createdAt: string;
												updatedAt: string;
												title: string;
												description: string;
												status: "ACTIVE" | "PENDING" | "ENDED";
												clubId: number & z.$brand<"ClubId">;
												startedAt?: string | null | undefined;
												endedAt?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:electionId"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$delete:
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
										output: object;
										outputFormat: string;
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 200;
								  };
						};
					},
					"/:electionId"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$get:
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
								  };
						};
					},
					"/:electionId/cryptography"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$post:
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
										output: object;
										outputFormat: string;
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											id: number & z.$brand<"ElectionId">;
											createdAt: string;
											updatedAt: string;
											title: string;
											description: string;
											status: "ACTIVE" | "PENDING" | "ENDED";
											clubId: number & z.$brand<"ClubId">;
											startedAt?: string | null | undefined;
											endedAt?: string | null | undefined;
										};
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:electionId/start"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$post:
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
										output: object;
										outputFormat: string;
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: {
											success: true;
											data: {
												id: number & z.$brand<"ElectionId">;
												createdAt: string;
												updatedAt: string;
												title: string;
												description: string;
												status: "ACTIVE" | "PENDING" | "ENDED";
												clubId: number & z.$brand<"ClubId">;
												startedAt?: string | null | undefined;
												endedAt?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:electionId/end"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$get:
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
										output: object;
										outputFormat: string;
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: unknown[];
										outputFormat: "json";
										status: 200;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 202;
								  };
						};
					},
					"/:electionId/results"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$get:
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
											id: number & z.$brand<"ElectionPositionId">;
											electionId: number & z.$brand<"ElectionId">;
											title: string;
											winnersCount: number;
											method: "PREFERENTIAL" | "PLURALITY";
										}[];
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:electionId/positions"
			  >
			| MergeSchemaPath<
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
										} & {
											json: {
												title: string;
												method?: "PREFERENTIAL" | "PLURALITY" | undefined;
												winnersCount?: number | undefined;
											};
										};
										output: object;
										outputFormat: string;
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
											};
										};
										output: {
											success: true;
											data: {
												id: number & z.$brand<"ElectionPositionId">;
												electionId: number & z.$brand<"ElectionId">;
												title: string;
												winnersCount: number;
												method: "PREFERENTIAL" | "PLURALITY";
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
			| MergeSchemaPath<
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
										output: object;
										outputFormat: string;
										status: 404;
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
											success: true;
											data: {
												id: number & z.$brand<"ElectionPositionId">;
												electionId: number & z.$brand<"ElectionId">;
												title: string;
												winnersCount: number;
												method: "PREFERENTIAL" | "PLURALITY";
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
								  };
						};
					},
					"/:electionId/positions/:positionId"
			  >
			| MergeSchemaPath<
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
										output: object;
										outputFormat: string;
										status: 404;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 200;
								  };
						};
					},
					"/:electionId/positions/:positionId"
			  >
			| MergeSchemaPath<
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
										output: object;
										outputFormat: string;
										status: 404;
								  }
								| {
										input: {
											param: {
												electionId: string;
												positionId: string;
											};
										};
										output: {
											positionId: number & z.$brand<"ElectionPositionId">;
											userId: number & z.$brand<"UserId">;
											manifesto: string;
										}[];
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:electionId/positions/:positionId/candidates"
			  >
			| MergeSchemaPath<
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
										output: object;
										outputFormat: string;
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
										output: object;
										outputFormat: string;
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
										output: object;
										outputFormat: string;
										status: 409;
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
										output: object;
										outputFormat: string;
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
											positionId: number & z.$brand<"ElectionPositionId">;
											userId: number & z.$brand<"UserId">;
											manifesto: string;
										};
										outputFormat: "json";
										status: 201;
								  };
						};
					},
					"/:electionId/positions/:positionId/candidates"
			  >
			| MergeSchemaPath<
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
										output: object;
										outputFormat: string;
										status: 404;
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
										output: object;
										outputFormat: string;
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
											success: true;
											data: {
												positionId: number & z.$brand<"ElectionPositionId">;
												userId: number & z.$brand<"UserId">;
												manifesto: string;
											};
										};
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:electionId/positions/:positionId/candidates/:userId"
			  >
			| MergeSchemaPath<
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
										output: object;
										outputFormat: string;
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
										output: object;
										outputFormat: string;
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
										status: 409;
								  };
						};
					},
					"/:electionId/positions/:positionId/candidates/:userId"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$post:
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
										output: object;
										outputFormat: string;
										status: 400;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 409;
								  }
								| {
										input: {
											param: {
												electionId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 403;
								  }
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
								  };
						};
					},
					"/:electionId/request"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$post:
								| {
										input: {
											json: {
												token: string;
												votes: {
													ballotId: number;
													positionId: number;
													candidateId: number;
													preference: number;
												}[];
											};
										};
										output: object;
										outputFormat: string;
										status: 400;
								  }
								| {
										input: {
											json: {
												token: string;
												votes: {
													ballotId: number;
													positionId: number;
													candidateId: number;
													preference: number;
												}[];
											};
										};
										output: object;
										outputFormat: string;
										status: 409;
								  }
								| {
										input: {
											json: {
												token: string;
												votes: {
													ballotId: number;
													positionId: number;
													candidateId: number;
													preference: number;
												}[];
											};
										};
										output: {
											message: string;
											ballotId: number;
											submittedAt: string;
										};
										outputFormat: "json";
										status: 201;
								  }
								| {
										input: {
											json: {
												token: string;
												votes: {
													ballotId: number;
													positionId: number;
													candidateId: number;
													preference: number;
												}[];
											};
										};
										output: object;
										outputFormat: string;
										status: 401;
								  };
						};
					},
					"/:electionId/cast"
			  >
			| MergeSchemaPath<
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
										output: object;
										outputFormat: string;
										status: 404;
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
										output: object;
										outputFormat: string;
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
										output: object;
										outputFormat: string;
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
											election: {
												id: number;
												title: string;
											};
											ballot: {
												id: number;
												submittedAt: string | null;
												votes: {
													positionId: number;
													candidateId: number;
													preference: number;
												}[];
											};
										};
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:electionId/verify"
			  >,
			"/elections"
	  >
	| MergeSchemaPath<
			| MergeSchemaPath<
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
											| "BALLOT_CONFIRMED";
										limit?: number | undefined;
										cursor?: number;
									};
								};
								output: {
									success: true;
									data: {
										id: number & z.$brand<"NotificationId">;
										createdAt: string;
										userId: number;
										type:
											| "ELECTION_STARTED"
											| "RESULTS_AVAILABLE"
											| "ESCALATION_APPROVED"
											| "ESCALATION_REJECTED"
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
			| MergeSchemaPath<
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
			| MergeSchemaPath<
					{
						"/": {
							$get:
								| {
										input: {
											param: {
												notificationId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 404;
								  }
								| {
										input: {
											param: {
												notificationId: string;
											};
										};
										output: {
											success: true;
											data: {
												id: number & z.$brand<"NotificationId">;
												createdAt: string;
												userId: number;
												type:
													| "ELECTION_STARTED"
													| "RESULTS_AVAILABLE"
													| "ESCALATION_APPROVED"
													| "ESCALATION_REJECTED"
													| "BALLOT_CONFIRMED";
												title: string;
												body: string;
												metadata?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:notificationId"
			  >
			| MergeSchemaPath<
					{
						"/": {
							$delete:
								| {
										input: {
											param: {
												notificationId: string;
											};
										};
										output: object;
										outputFormat: string;
										status: 404;
								  }
								| {
										input: {
											param: {
												notificationId: string;
											};
										};
										output: {
											success: true;
											data: {
												id: number & z.$brand<"NotificationId">;
												createdAt: string;
												userId: number;
												type:
													| "ELECTION_STARTED"
													| "RESULTS_AVAILABLE"
													| "ESCALATION_APPROVED"
													| "ESCALATION_REJECTED"
													| "BALLOT_CONFIRMED";
												title: string;
												body: string;
												metadata?: string | null | undefined;
											};
										};
										outputFormat: "json";
										status: 200;
								  };
						};
					},
					"/:notificationId"
			  >,
			"/notifications"
	  >
	| MergeSchemaPath<
			MergeSchemaPath<
				{
					"/": {
						$get: {
							input: object;
							output: {
								id: number & z.$brand<"UserId">;
								email: string;
								firstName: string;
								lastName: string;
								isSuperAdmin: boolean;
								courseCode?: string | null | undefined;
								courseMode?: string | null | undefined;
								courseLocation?: string | null | undefined;
								courseStartDate?: string | null | undefined;
							};
							outputFormat: "json";
							status: 200;
						};
					};
				},
				"/profile"
			>,
			"/settings"
	  >,
	"/",
	"*"
>;

export const createClient = hc<AppType>;

type ClientType = ReturnType<typeof createClient>;
export type Club = InferResponseType<ClientType["clubs"]["$get"]>[0];
export type Election = InferResponseType<ClientType["elections"]["$get"]>[0];
export type ElectionPosition = Extract<
	InferResponseType<
		ClientType["elections"][":electionId"]["positions"]["$get"]
	>,
	unknown[]
>[0];
export type ElectionCandidate = Extract<
	InferResponseType<
		ClientType["elections"][":electionId"]["positions"][":positionId"]["candidates"]["$get"]
	>,
	unknown[]
>[0];
export type VotingMethod = ElectionPosition["method"];
