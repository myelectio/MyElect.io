# ElectionsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createBallot**](ElectionsApi.md#createballot) | **POST** /elections/{electionId}/ballots | Create ballot |
| [**createCandidate**](ElectionsApi.md#createcandidateoperation) | **POST** /elections/{electionId}/positions/{positionId}/candidates | Create candidate |
| [**createElection**](ElectionsApi.md#createelectionoperation) | **POST** /elections | Create election |
| [**createPosition**](ElectionsApi.md#createpositionoperation) | **POST** /elections/{electionId}/positions | Create position |
| [**deleteCandidate**](ElectionsApi.md#deletecandidate) | **DELETE** /elections/{electionId}/positions/{positionId}/candidates/{userId} | Delete candidate |
| [**deleteElection**](ElectionsApi.md#deleteelection) | **DELETE** /elections/{electionId} | Delete election |
| [**deletePosition**](ElectionsApi.md#deleteposition) | **DELETE** /elections/{electionId}/positions/{positionId} | Delete position |
| [**endElection**](ElectionsApi.md#endelection) | **POST** /elections/{electionId}/end | End election |
| [**getBallot**](ElectionsApi.md#getballot) | **GET** /elections/{electionId}/ballots | Get ballot |
| [**getCandidates**](ElectionsApi.md#getcandidates) | **GET** /elections/{electionId}/positions/{positionId}/candidates | Get candidates |
| [**getElectionById**](ElectionsApi.md#getelectionbyid) | **GET** /elections/{electionId} | Get election by ID |
| [**getElectionResults**](ElectionsApi.md#getelectionresults) | **GET** /elections/{electionId}/results | Get election results |
| [**getElections**](ElectionsApi.md#getelections) | **GET** /elections | Get elections |
| [**getPositions**](ElectionsApi.md#getpositions) | **GET** /elections/{electionId}/positions | Get positions |
| [**startElection**](ElectionsApi.md#startelection) | **POST** /elections/{electionId}/start | Start election |
| [**submitBallot**](ElectionsApi.md#submitballot) | **POST** /elections/{electionId}/ballots/submit | Submit ballot |
| [**updateBallot**](ElectionsApi.md#updateballotoperation) | **PATCH** /elections/{electionId}/ballots | Update ballot |
| [**updateCandidate**](ElectionsApi.md#updatecandidateoperation) | **PATCH** /elections/{electionId}/positions/{positionId}/candidates/{userId} | Update candidate |
| [**updateElection**](ElectionsApi.md#updateelectionoperation) | **PATCH** /elections/{electionId} | Update election |
| [**updatePosition**](ElectionsApi.md#updatepositionoperation) | **PATCH** /elections/{electionId}/positions/{positionId} | Update position |



## createBallot

> GetBallot200Response createBallot(electionId)

Create ballot

Creates an empty draft ballot for the authenticated user. User must be a club member to vote. Blocked if election is not ACTIVE.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { CreateBallotRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
  } satisfies CreateBallotRequest;

  try {
    const data = await api.createBallot(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**GetBallot200Response**](GetBallot200Response.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Ballot created. |  -  |
| **400** | Election is not active or invalid state. |  -  |
| **403** | You are not a member of this club. |  -  |
| **404** | Election not found. |  -  |
| **409** | Ballot already exists. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createCandidate

> GetCandidates200ResponseInner createCandidate(positionId, electionId, createCandidateRequest)

Create candidate

Nominates a club member as a candidate for a position. Nominee must be a club member. Blocked once election is ACTIVE or ENDED.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { CreateCandidateOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    positionId: 56,
    // number
    electionId: 56,
    // CreateCandidateRequest | Candidate data (optional)
    createCandidateRequest: ...,
  } satisfies CreateCandidateOperationRequest;

  try {
    const data = await api.createCandidate(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **positionId** | `number` |  | [Defaults to `undefined`] |
| **electionId** | `number` |  | [Defaults to `undefined`] |
| **createCandidateRequest** | [CreateCandidateRequest](CreateCandidateRequest.md) | Candidate data | [Optional] |

### Return type

[**GetCandidates200ResponseInner**](GetCandidates200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Candidate created. |  -  |
| **400** | Invalid request or election state. |  -  |
| **403** | Nominee must be a member of the club. |  -  |
| **404** | Election or position not found. |  -  |
| **409** | User is already a candidate for this position. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createElection

> GetElections200ResponseInner createElection(createElectionRequest)

Create election

Creates a new election in PENDING state.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { CreateElectionOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // CreateElectionRequest | Election data (optional)
    createElectionRequest: ...,
  } satisfies CreateElectionOperationRequest;

  try {
    const data = await api.createElection(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **createElectionRequest** | [CreateElectionRequest](CreateElectionRequest.md) | Election data | [Optional] |

### Return type

[**GetElections200ResponseInner**](GetElections200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Election created. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createPosition

> GetPositions200ResponseInner createPosition(electionId, createPositionRequest)

Create position

Creates a new position for a PENDING election. Blocked once election is ACTIVE or ENDED.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { CreatePositionOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
    // CreatePositionRequest | Position data (optional)
    createPositionRequest: ...,
  } satisfies CreatePositionOperationRequest;

  try {
    const data = await api.createPosition(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |
| **createPositionRequest** | [CreatePositionRequest](CreatePositionRequest.md) | Position data | [Optional] |

### Return type

[**GetPositions200ResponseInner**](GetPositions200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Position created. |  -  |
| **400** | Invalid request or election state. |  -  |
| **404** | Election not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteCandidate

> deleteCandidate(positionId, userId, electionId)

Delete candidate

Withdraws a candidate nomination. Blocked once election is ACTIVE or ENDED.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { DeleteCandidateRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    positionId: 56,
    // number
    userId: 56,
    // number
    electionId: 56,
  } satisfies DeleteCandidateRequest;

  try {
    const data = await api.deleteCandidate(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **positionId** | `number` |  | [Defaults to `undefined`] |
| **userId** | `number` |  | [Defaults to `undefined`] |
| **electionId** | `number` |  | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Candidate withdrawn successfully. |  -  |
| **400** | Candidates can only be withdrawn before election starts. |  -  |
| **404** | Election, position, or candidate not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteElection

> deleteElection(electionId)

Delete election

Deletes a PENDING election. Blocked once election is ACTIVE or ENDED.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { DeleteElectionRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
  } satisfies DeleteElectionRequest;

  try {
    const data = await api.deleteElection(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Election deleted. |  -  |
| **400** | Cannot delete an active or ended election. |  -  |
| **404** | Election not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deletePosition

> deletePosition(electionId, positionId)

Delete position

Deletes a position and all its candidates. Blocked once election is ACTIVE or ENDED.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { DeletePositionRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
    // number
    positionId: 56,
  } satisfies DeletePositionRequest;

  try {
    const data = await api.deletePosition(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |
| **positionId** | `number` |  | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Position deleted. |  -  |
| **400** | Cannot delete positions of an active or ended election. |  -  |
| **404** | Election or position not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## endElection

> GetElections200ResponseInner endElection(electionId)

End election

Transitions election from ACTIVE → ENDED. Sets endedAt timestamp as audit record. Triggers result computation via scheduler on next cron cycle. Blocked if election is PENDING or already ENDED.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { EndElectionRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
  } satisfies EndElectionRequest;

  try {
    const data = await api.endElection(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**GetElections200ResponseInner**](GetElections200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Election ended. |  -  |
| **400** | Election state error. |  -  |
| **404** | Election not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getBallot

> GetBallot200Response getBallot(electionId)

Get ballot

Returns the authenticated user\&#39;s ballot with all votes for an election.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { GetBallotRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
  } satisfies GetBallotRequest;

  try {
    const data = await api.getBallot(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**GetBallot200Response**](GetBallot200Response.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Ballot found. |  -  |
| **404** | Ballot not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getCandidates

> Array&lt;GetCandidates200ResponseInner&gt; getCandidates(positionId, electionId)

Get candidates

Returns all candidates for a position with their user details.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { GetCandidatesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    positionId: 56,
    // number
    electionId: 56,
  } satisfies GetCandidatesRequest;

  try {
    const data = await api.getCandidates(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **positionId** | `number` |  | [Defaults to `undefined`] |
| **electionId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**Array&lt;GetCandidates200ResponseInner&gt;**](GetCandidates200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Candidates listed. |  -  |
| **404** | Position not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getElectionById

> GetElections200ResponseInner getElectionById(electionId)

Get election by ID

Returns a single election with its derived status field.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { GetElectionByIdRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
  } satisfies GetElectionByIdRequest;

  try {
    const data = await api.getElectionById(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**GetElections200ResponseInner**](GetElections200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Election found. |  -  |
| **404** | Election not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getElectionResults

> Array&lt;any&gt; getElectionResults(electionId)

Get election results

Returns computed results for all positions in an ENDED election. Returns 202 if election has ended but results are not yet computed.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { GetElectionResultsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
  } satisfies GetElectionResultsRequest;

  try {
    const data = await api.getElectionResults(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |

### Return type

**Array<any>**

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Results listed. |  -  |
| **202** | Results are being computed. |  -  |
| **400** | Results are not available until election ends. |  -  |
| **404** | Election not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getElections

> Array&lt;GetElections200ResponseInner&gt; getElections()

Get elections

Returns all elections for clubs the authenticated user is a member of.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { GetElectionsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  try {
    const data = await api.getElections();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**Array&lt;GetElections200ResponseInner&gt;**](GetElections200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Elections listed. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getPositions

> Array&lt;GetPositions200ResponseInner&gt; getPositions(electionId)

Get positions

Returns all positions for an election with their candidates.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { GetPositionsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
  } satisfies GetPositionsRequest;

  try {
    const data = await api.getPositions(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**Array&lt;GetPositions200ResponseInner&gt;**](GetPositions200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Positions listed. |  -  |
| **404** | Election not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## startElection

> GetElections200ResponseInner startElection(electionId)

Start election

Transitions election from PENDING → ACTIVE. Sets startedAt timestamp as audit record. Blocked if election is already ACTIVE or ENDED.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { StartElectionRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
  } satisfies StartElectionRequest;

  try {
    const data = await api.startElection(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**GetElections200ResponseInner**](GetElections200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Election started. |  -  |
| **400** | Election has already started. |  -  |
| **404** | Election not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## submitBallot

> GetBallot200Response submitBallot(electionId)

Submit ballot

Submits and locks the authenticated user\&#39;s ballot. COMPLETE validation — all positions must have valid votes. Blocked if ballot is already submitted, empty, or election is not ACTIVE.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { SubmitBallotRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
  } satisfies SubmitBallotRequest;

  try {
    const data = await api.submitBallot(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**GetBallot200Response**](GetBallot200Response.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Ballot submitted. |  -  |
| **400** | Invalid ballot or election state. |  -  |
| **404** | Election or ballot not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateBallot

> updateBallot(electionId, updateBallotRequest)

Update ballot

Updates votes on a draft ballot using DRAFT validation mode. Blocked if ballot is already submitted or election is not ACTIVE.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { UpdateBallotOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
    // UpdateBallotRequest | Ballot update data (optional)
    updateBallotRequest: ...,
  } satisfies UpdateBallotOperationRequest;

  try {
    const data = await api.updateBallot(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |
| **updateBallotRequest** | [UpdateBallotRequest](UpdateBallotRequest.md) | Ballot update data | [Optional] |

### Return type

`void` (Empty response body)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Ballot updated. |  -  |
| **400** | Invalid votes or election/ballot state. |  -  |
| **404** | Election or ballot not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateCandidate

> GetCandidates200ResponseInner updateCandidate(positionId, userId, electionId, updateCandidateRequest)

Update candidate

Updates a candidate\&#39;s manifesto. Blocked once election is ACTIVE or ENDED.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { UpdateCandidateOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    positionId: 56,
    // number
    userId: 56,
    // number
    electionId: 56,
    // UpdateCandidateRequest | Candidate update data (optional)
    updateCandidateRequest: ...,
  } satisfies UpdateCandidateOperationRequest;

  try {
    const data = await api.updateCandidate(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **positionId** | `number` |  | [Defaults to `undefined`] |
| **userId** | `number` |  | [Defaults to `undefined`] |
| **electionId** | `number` |  | [Defaults to `undefined`] |
| **updateCandidateRequest** | [UpdateCandidateRequest](UpdateCandidateRequest.md) | Candidate update data | [Optional] |

### Return type

[**GetCandidates200ResponseInner**](GetCandidates200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Candidate updated. |  -  |
| **400** | Invalid request or election state. |  -  |
| **404** | Election, position, or candidate not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateElection

> GetElections200ResponseInner updateElection(electionId, updateElectionRequest)

Update election

Updates title or description of a PENDING election. Blocked once election is ACTIVE or ENDED.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { UpdateElectionOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
    // UpdateElectionRequest | Election update data (optional)
    updateElectionRequest: ...,
  } satisfies UpdateElectionOperationRequest;

  try {
    const data = await api.updateElection(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |
| **updateElectionRequest** | [UpdateElectionRequest](UpdateElectionRequest.md) | Election update data | [Optional] |

### Return type

[**GetElections200ResponseInner**](GetElections200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Election updated. |  -  |
| **400** | Invalid request or election state. |  -  |
| **404** | Election not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updatePosition

> GetPositions200ResponseInner updatePosition(electionId, positionId, updatePositionRequest)

Update position

Updates title, winnersCount, or method of a position. Blocked once election is ACTIVE or ENDED.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { UpdatePositionOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // number
    electionId: 56,
    // number
    positionId: 56,
    // UpdatePositionRequest | Position update data (optional)
    updatePositionRequest: ...,
  } satisfies UpdatePositionOperationRequest;

  try {
    const data = await api.updatePosition(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **electionId** | `number` |  | [Defaults to `undefined`] |
| **positionId** | `number` |  | [Defaults to `undefined`] |
| **updatePositionRequest** | [UpdatePositionRequest](UpdatePositionRequest.md) | Position update data | [Optional] |

### Return type

[**GetPositions200ResponseInner**](GetPositions200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Position updated. |  -  |
| **400** | Invalid request or election state. |  -  |
| **404** | Election or position not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

