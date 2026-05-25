import { hc, type InferResponseType } from "hono/client";

type AppType = import("hono/hono-base").HonoBase<
	object,
	| import("hono/types").MergeSchemaPath<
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
									id: number & import("zod").$brand<"ClubId">;
									name: string;
									shortName: string;
									category: string;
									status: "ACTIVE" | "INACTIVE";
									_count: {
										memberships: number;
									};
									memberships: {
										userId: number & import("zod").$brand<"UserId">;
										role: "MEMBER" | "ADMIN";
									}[];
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
											id: number & import("zod").$brand<"ClubId">;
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
												id: number & import("zod").$brand<"UserId">;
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
											clubId: number & import("zod").$brand<"ClubId">;
											userId: number & import("zod").$brand<"UserId">;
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
									status: 403;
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
											clubId: number & import("zod").$brand<"ClubId">;
											userId: number & import("zod").$brand<"UserId">;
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
			| import("hono/types").MergeSchemaPath<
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
												id: number & import("zod").$brand<"ClubId">;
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
			| import("hono/types").MergeSchemaPath<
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
											id: number & import("zod").$brand<"UserId">;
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
			| import("hono/types").MergeSchemaPath<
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
													id: number & import("zod").$brand<"UserId">;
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
			| import("hono/types").MergeSchemaPath<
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
													id: number & import("zod").$brand<"ClubId">;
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
	| import("hono/types").MergeSchemaPath<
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
									id: number & import("zod").$brand<"ElectionId">;
									createdAt: string;
									updatedAt: string;
									title: string;
									description: string;
									status: "ACTIVE" | "SCHEDULED" | "DRAFT" | "ENDED";
									clubId: number & import("zod").$brand<"ClubId">;
									startedAt?: string | null | undefined;
									endedAt?: string | null | undefined;
									computedAt?: string | null | undefined;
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
											description: string;
											status: "ACTIVE" | "SCHEDULED" | "DRAFT" | "ENDED";
											clubId: number & import("zod").$brand<"ClubId">;
											title: string;
											createdAt: string;
											updatedAt: string;
											canCastVote: boolean;
											startedAt?: string | null | undefined;
											endedAt?: string | null | undefined;
											computedAt?: string | null | undefined;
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
			  } & {
					"/": {
						$post:
							| {
									input: {
										json: {
											description: string;
											clubId: number;
											title: string;
											startedAt?: string | number;
											endedAt?: string | number;
										};
									};
									output: {
										success: true;
										data: {
											id: number & import("zod").$brand<"ElectionId">;
											createdAt: string;
											updatedAt: string;
											title: string;
											description: string;
											status: "ACTIVE" | "SCHEDULED" | "DRAFT" | "ENDED";
											clubId: number & import("zod").$brand<"ClubId">;
											startedAt?: string | null | undefined;
											endedAt?: string | null | undefined;
											computedAt?: string | null | undefined;
										};
									};
									outputFormat: "json";
									status: 201;
							  }
							| {
									input: {
										json: {
											description: string;
											clubId: number;
											title: string;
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
											clubId: number;
											title: string;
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
			  } & {
					"/:electionId": {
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
											status?: "SCHEDULED" | "DRAFT";
										};
									};
									output: {
										success: true;
										data: {
											description: string;
											status: "ACTIVE" | "SCHEDULED" | "DRAFT" | "ENDED";
											clubId: number & import("zod").$brand<"ClubId">;
											title: string;
											createdAt: string;
											updatedAt: string;
											startedAt?: string | null | undefined;
											endedAt?: string | null | undefined;
											computedAt?: string | null | undefined;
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
											status?: "SCHEDULED" | "DRAFT";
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
											status?: "SCHEDULED" | "DRAFT";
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
					"/:electionId": {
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
											description: string;
											status: "ACTIVE" | "SCHEDULED" | "DRAFT" | "ENDED";
											clubId: number & import("zod").$brand<"ClubId">;
											title: string;
											createdAt: string;
											updatedAt: string;
											startedAt?: string | null | undefined;
											endedAt?: string | null | undefined;
											computedAt?: string | null | undefined;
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
			  } & {
					"/:electionId/positions": {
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
											method: "PREFERENTIAL" | "PLURALITY";
											id: number & import("zod").$brand<"ElectionPositionId">;
											title: string;
											winnersCount: number;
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
			  } & {
					"/:electionId/positions/:positionId": {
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
											method: "PREFERENTIAL" | "PLURALITY";
											title: string;
											winnersCount: number;
											order: number;
											_count: {
												candidates: number;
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
			  } & {
					"/:electionId/positions": {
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
											id: number & import("zod").$brand<"ElectionPositionId">;
											electionId: number & import("zod").$brand<"ElectionId">;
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
			  } & {
					"/:electionId/positions/:positionId": {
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
			  } & {
					"/:electionId/positions/:positionId": {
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
			  } & {
					"/:electionId/positions/:positionId/candidates": {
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
											userId: number & import("zod").$brand<"UserId">;
											manifesto: string;
											user: {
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
			  } & {
					"/:electionId/positions/:positionId/candidates/:userId": {
						$get:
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
											user: {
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
							  };
					};
			  } & {
					"/:electionId/positions/:positionId/candidates": {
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
											manifesto: string;
											user: {
												firstName: string;
												lastName: string;
											};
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
			  } & {
					"/:electionId/positions/:positionId/candidates/:userId": {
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
											manifesto: string;
											user: {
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
			  } & {
					"/:electionId/positions/:positionId/candidates/:userId": {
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
											user: {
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
			  } & {
					"/:electionId/demographics": {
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
											eligibleVoters: number;
											actualVoters: number;
											demographics: [
												{
													key: "faculty";
													label: string;
													description: string;
													buckets: {
														id: string;
														label: string;
														eligibleVoters: number;
														actualVoters: number;
													}[];
												},
												{
													key: "yearLevel";
													label: string;
													description: string;
													buckets: {
														id: string;
														label: string;
														eligibleVoters: number;
														actualVoters: number;
													}[];
												},
												{
													key: "campus";
													label: string;
													description: string;
													buckets: {
														id: string;
														label: string;
														eligibleVoters: number;
														actualVoters: number;
													}[];
												},
											];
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
			  } & {
					"/:electionId/statistics/timeline": {
						$get:
							| {
									input: {
										param: {
											electionId: string;
										};
									} & {
										query: {
											from?: string;
											to?: string;
											interval?: string | undefined;
										};
									};
									output: {
										success: true;
										data: {
											date: string;
											votes: number;
											cumulativeVotes: number;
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
									} & {
										query: {
											from?: string;
											to?: string;
											interval?: string | undefined;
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
			| import("hono/types").MergeSchemaPath<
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
			| import("hono/types").MergeSchemaPath<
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
												status: "ACTIVE" | "SCHEDULED" | "DRAFT" | "ENDED";
												clubId: number & import("zod").$brand<"ClubId">;
												title: string;
												createdAt: string;
												updatedAt: string;
												startedAt?: string | null | undefined;
												endedAt?: string | null | undefined;
												computedAt?: string | null | undefined;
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
			| import("hono/types").MergeSchemaPath<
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
												id: number & import("zod").$brand<"ElectionId">;
												createdAt: string;
												updatedAt: string;
												title: string;
												description: string;
												status: "ACTIVE" | "SCHEDULED" | "DRAFT" | "ENDED";
												clubId: number & import("zod").$brand<"ClubId">;
												startedAt?: string | null | undefined;
												endedAt?: string | null | undefined;
												computedAt?: string | null | undefined;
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
			| import("hono/types").MergeSchemaPath<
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
														import("zod").$brand<"ElectionPositionId">;
													candidateId: number & import("zod").$brand<"UserId">;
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
															import("zod").$brand<"ElectionPositionId">;
														candidateId: number &
															import("zod").$brand<"UserId">;
														count: number;
													}[];
													elliminated: {
														roundId: number;
														positionId: number &
															import("zod").$brand<"ElectionPositionId">;
														candidateId: number &
															import("zod").$brand<"UserId">;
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
			| import("hono/types").MergeSchemaPath<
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
			| import("hono/types").MergeSchemaPath<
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
												id: number & import("zod").$brand<"BallotId">;
												createdAt: string;
												updatedAt: string;
												electionId: number & import("zod").$brand<"ElectionId">;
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
			| import("hono/types").MergeSchemaPath<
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
												ballot: {
													votes: {
														positionId: number &
															import("zod").$brand<"ElectionPositionId">;
														candidateId: number &
															import("zod").$brand<"UserId">;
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
	| import("hono/types").MergeSchemaPath<
			| import("hono/types").MergeSchemaPath<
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
										id: number & import("zod").$brand<"NotificationId">;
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
			| import("hono/types").MergeSchemaPath<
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
			| import("hono/types").MergeSchemaPath<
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
												id: number & import("zod").$brand<"NotificationId">;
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
			| import("hono/types").MergeSchemaPath<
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
												userId: number;
												title: string;
												body: string;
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
	| import("hono/types").MergeSchemaPath<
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
									id: number & import("zod").$brand<"ClubId">;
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
											id: number & import("zod").$brand<"UserId">;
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
											id: number & import("zod").$brand<"ClubId">;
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
													id: number & import("zod").$brand<"UserId">;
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
										clubId: number & import("zod").$brand<"ClubId">;
										userId: number & import("zod").$brand<"UserId">;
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
										clubId: number & import("zod").$brand<"ClubId">;
										userId: number & import("zod").$brand<"UserId">;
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
	| import("hono/types").MergeSchemaPath<
			{
				"/settings/profile": {
					$get: {
						input: object;
						output: {
							success: true;
							data: {
								id: number & import("zod").$brand<"UserId">;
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
			} & {
				"/settings/accessibility": {
					$get: {
						input: object;
						output: {
							success: true;
							data: {
								fontFamily: "DEFAULT" | "OPENDYSLEXIC";
								fontSize: number;
								reduceMotion: boolean;
								highContrast: boolean;
								pointerSize: "DEFAULT" | "LARGE";
								lineSpacing: "DEFAULT" | "LARGE";
								wordSpacing: "DEFAULT" | "LARGE";
							};
						};
						outputFormat: "json";
						status: 200;
					};
				};
			} & {
				"/settings/accessibility": {
					$patch: {
						input: {
							json: {
								fontFamily?: "DEFAULT" | "OPENDYSLEXIC";
								fontSize?: number;
								reduceMotion?: boolean;
								highContrast?: boolean;
								pointerSize?: "DEFAULT" | "LARGE";
								lineSpacing?: "DEFAULT" | "LARGE";
								wordSpacing?: "DEFAULT" | "LARGE";
							};
						};
						output: {
							success: true;
							data: {
								fontFamily: "DEFAULT" | "OPENDYSLEXIC";
								fontSize: number;
								reduceMotion: boolean;
								highContrast: boolean;
								pointerSize: "DEFAULT" | "LARGE";
								lineSpacing: "DEFAULT" | "LARGE";
								wordSpacing: "DEFAULT" | "LARGE";
							};
						};
						outputFormat: "json";
						status: 200;
					};
				};
			},
			"/"
	  >
	| import("hono/types").MergeSchemaPath<
			{
				"/users": {
					$get:
						| {
								input: object;
								output: {
									success: true;
									data: {
										id: number & import("zod").$brand<"UserId">;
										email: string;
										firstName: string;
										lastName: string;
										clubMemberships: {
											role: "MEMBER" | "ADMIN";
											club: {
												id: number & import("zod").$brand<"ClubId">;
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
										id: number & import("zod").$brand<"UserId">;
										email: string;
										firstName: string;
										lastName: string;
										clubMemberships: {
											role: "MEMBER" | "ADMIN";
											club: {
												id: number & import("zod").$brand<"ClubId">;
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
export type BallotData = Extract<
	InferResponseType<ClientType["elections"][":electionId"]["verify"]["$get"]>,
	{ success: true }
>["data"];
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
export type ElectionWithId = Election &
	Pick<
		Extract<
			InferResponseType<ClientType["elections"]["$get"]>,
			{ success: true }
		>["data"][0],
		"id"
	>;
export type ElectionId = ElectionWithId["id"];
export type ElectionStatus = Election["status"];
export type ElectionPosition = Extract<
	InferResponseType<
		ClientType["elections"][":electionId"]["positions"][":positionId"]["$get"]
	>,
	{ success: true }
>["data"];
export type ElectionPositionWithId = ElectionPosition &
	Pick<
		Extract<
			InferResponseType<
				ClientType["elections"][":electionId"]["positions"]["$get"]
			>,
			{ success: true }
		>["data"][0],
		"id"
	>;
export type ElectionPositionId = ElectionPositionWithId["id"];
export type VotingMethod = ElectionPosition["method"];
export type ElectionCandidate = Extract<
	InferResponseType<
		ClientType["elections"][":electionId"]["positions"][":positionId"]["candidates"][":userId"]["$get"]
	>,
	{ success: true }
>["data"];
export type ElectionCandidateWithId = ElectionCandidate &
	Pick<
		Extract<
			InferResponseType<
				ClientType["elections"][":electionId"]["positions"][":positionId"]["candidates"]["$get"]
			>,
			{ success: true }
		>["data"][0],
		"userId"
	>;
export type ElectionResult = Extract<
	InferResponseType<ClientType["elections"][":electionId"]["results"]["$get"]>,
	{ success: true }
>["data"][0];
export type ElectionDemographics = Extract<
	InferResponseType<
		ClientType["elections"][":electionId"]["demographics"]["$get"]
	>,
	{ success: true }
>["data"];
export type ElectionTimelineStatistics = Extract<
	InferResponseType<
		ClientType["elections"][":electionId"]["statistics"]["timeline"]["$get"]
	>,
	{ success: true }
>["data"];
export type Notification = Extract<
	InferResponseType<ClientType["notifications"][":notificationId"]["$get"]>,
	{ success: true }
>["data"];
export type AccessibilitySettings = Extract<
	InferResponseType<ClientType["settings"]["accessibility"]["$get"]>,
	{ success: true }
>["data"];
export type User = Extract<
	InferResponseType<ClientType["users"][":userId"]["$get"]>,
	{ success: true }
>["data"];
export type UserId = User["id"];
