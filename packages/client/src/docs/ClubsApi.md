# ClubsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**addClubMembership**](ClubsApi.md#addclubmembershipoperation) | **POST** /clubs/{clubId}/members | Add club membership |
| [**approveEscalation**](ClubsApi.md#approveescalation) | **POST** /clubs/escalations/{requestId}/approve | Approve escalation request |
| [**createEscalation**](ClubsApi.md#createescalationoperation) | **POST** /clubs/{clubId}/escalations | Create escalation request |
| [**deleteClub**](ClubsApi.md#deleteclub) | **DELETE** /clubs/{clubId} | Delete club by ID |
| [**deleteClubMembership**](ClubsApi.md#deleteclubmembership) | **DELETE** /clubs/{clubId}/members/{studentId} | Delete club membership |
| [**getClub**](ClubsApi.md#getclub) | **GET** /clubs/{clubId} | Get club by ID |
| [**getClubMemberships**](ClubsApi.md#getclubmemberships) | **GET** /clubs/{clubId}/members | Get club memberships |
| [**getClubs**](ClubsApi.md#getclubs) | **GET** /clubs | Get clubs |
| [**getEscalations**](ClubsApi.md#getescalations) | **GET** /clubs/escalations | Get escalation requests |
| [**getMyEscalations**](ClubsApi.md#getmyescalations) | **GET** /clubs/escalations/me/me | Get my escalation requests |
| [**rejectEscalation**](ClubsApi.md#rejectescalation) | **POST** /clubs/escalations/{requestId}/reject | Reject escalation request |
| [**updateClub**](ClubsApi.md#updatecluboperation) | **PATCH** /clubs/{clubId} | Update club by ID |
| [**updateClubMembership**](ClubsApi.md#updateclubmembershipoperation) | **PATCH** /clubs/{clubId}/members/{studentId} | Update club membership |



## addClubMembership

> GetClubMemberships200ResponseInner addClubMembership(clubId, addClubMembershipRequest)

Add club membership

Adds a student as a club member.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { AddClubMembershipOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  const body = {
    // number
    clubId: 56,
    // AddClubMembershipRequest | Membership creation parameters (optional)
    addClubMembershipRequest: ...,
  } satisfies AddClubMembershipOperationRequest;

  try {
    const data = await api.addClubMembership(body);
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
| **clubId** | `number` |  | [Defaults to `undefined`] |
| **addClubMembershipRequest** | [AddClubMembershipRequest](AddClubMembershipRequest.md) | Membership creation parameters | [Optional] |

### Return type

[**GetClubMemberships200ResponseInner**](GetClubMemberships200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Club membership added. |  -  |
| **404** | Club or student not found. |  -  |
| **409** | Student is already a member of this club. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## approveEscalation

> GetEscalations200ResponseInner approveEscalation(requestId)

Approve escalation request

Superadmin approves a pending escalation request.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { ApproveEscalationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  const body = {
    // number
    requestId: 56,
  } satisfies ApproveEscalationRequest;

  try {
    const data = await api.approveEscalation(body);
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
| **requestId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**GetEscalations200ResponseInner**](GetEscalations200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Escalation request approved. |  -  |
| **404** | Escalation request not found. |  -  |
| **409** | Request has already been resolved. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createEscalation

> CreateEscalation201Response createEscalation(clubId, createEscalationRequest)

Create escalation request

Authenticated user submits a request to become admin of a club.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { CreateEscalationOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  const body = {
    // number
    clubId: 56,
    // CreateEscalationRequest | Escalation request parameters (optional)
    createEscalationRequest: ...,
  } satisfies CreateEscalationOperationRequest;

  try {
    const data = await api.createEscalation(body);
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
| **clubId** | `number` |  | [Defaults to `undefined`] |
| **createEscalationRequest** | [CreateEscalationRequest](CreateEscalationRequest.md) | Escalation request parameters | [Optional] |

### Return type

[**CreateEscalation201Response**](CreateEscalation201Response.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Escalation request created. |  -  |
| **403** | User is not a member of this club. |  -  |
| **409** | User is already an admin or has a pending request. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteClub

> GetClubs200ResponseInner deleteClub(clubId)

Delete club by ID

Superadmin only — deletes a club and all associated memberships and elections.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { DeleteClubRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  const body = {
    // number
    clubId: 56,
  } satisfies DeleteClubRequest;

  try {
    const data = await api.deleteClub(body);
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
| **clubId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**GetClubs200ResponseInner**](GetClubs200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Club deleted. |  -  |
| **404** | Club not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteClubMembership

> GetClubMemberships200ResponseInner deleteClubMembership(clubId, studentId)

Delete club membership

Deletes a member\&#39;s role.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { DeleteClubMembershipRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  const body = {
    // number
    clubId: 56,
    // number
    studentId: 56,
  } satisfies DeleteClubMembershipRequest;

  try {
    const data = await api.deleteClubMembership(body);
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
| **clubId** | `number` |  | [Defaults to `undefined`] |
| **studentId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**GetClubMemberships200ResponseInner**](GetClubMemberships200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Club membership deleted. |  -  |
| **404** | Club membership not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getClub

> GetClubs200ResponseInner getClub(clubId)

Get club by ID

Returns a single club by ID.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { GetClubRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  const body = {
    // number
    clubId: 56,
  } satisfies GetClubRequest;

  try {
    const data = await api.getClub(body);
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
| **clubId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**GetClubs200ResponseInner**](GetClubs200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Club found. |  -  |
| **404** | Club not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getClubMemberships

> Array&lt;GetClubMemberships200ResponseInner&gt; getClubMemberships(clubId)

Get club memberships

Returns all members of a club with their user details and role.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { GetClubMembershipsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  const body = {
    // number
    clubId: 56,
  } satisfies GetClubMembershipsRequest;

  try {
    const data = await api.getClubMemberships(body);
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
| **clubId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**Array&lt;GetClubMemberships200ResponseInner&gt;**](GetClubMemberships200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Club memberships listed. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getClubs

> Array&lt;GetClubs200ResponseInner&gt; getClubs()

Get clubs

Returns all clubs.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { GetClubsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  try {
    const data = await api.getClubs();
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

[**Array&lt;GetClubs200ResponseInner&gt;**](GetClubs200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Clubs listed. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getEscalations

> Array&lt;GetEscalations200ResponseInner&gt; getEscalations(status)

Get escalation requests

Superadmin only — returns all escalation requests.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { GetEscalationsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  const body = {
    // 'PENDING' | 'APPROVED' | 'REJECTED' (optional)
    status: status_example,
  } satisfies GetEscalationsRequest;

  try {
    const data = await api.getEscalations(body);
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
| **status** | `PENDING`, `APPROVED`, `REJECTED` |  | [Optional] [Defaults to `undefined`] [Enum: PENDING, APPROVED, REJECTED] |

### Return type

[**Array&lt;GetEscalations200ResponseInner&gt;**](GetEscalations200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Escalation requests listed. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getMyEscalations

> Array&lt;GetMyEscalations200ResponseInner&gt; getMyEscalations()

Get my escalation requests

Returns the authenticated user\&#39;s own escalation requests.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { GetMyEscalationsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  try {
    const data = await api.getMyEscalations();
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

[**Array&lt;GetMyEscalations200ResponseInner&gt;**](GetMyEscalations200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Escalation requests listed. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## rejectEscalation

> GetEscalations200ResponseInner rejectEscalation(requestId)

Reject escalation request

Superadmin rejects a pending escalation request.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { RejectEscalationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  const body = {
    // number
    requestId: 56,
  } satisfies RejectEscalationRequest;

  try {
    const data = await api.rejectEscalation(body);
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
| **requestId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**GetEscalations200ResponseInner**](GetEscalations200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Escalation request rejected. |  -  |
| **404** | Escalation request not found. |  -  |
| **409** | Request has already been resolved. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateClub

> GetClubs200ResponseInner updateClub(clubId, updateClubRequest)

Update club by ID

Updates name and/or category of a club.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { UpdateClubOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  const body = {
    // number
    clubId: 56,
    // UpdateClubRequest | Fields to update (optional)
    updateClubRequest: ...,
  } satisfies UpdateClubOperationRequest;

  try {
    const data = await api.updateClub(body);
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
| **clubId** | `number` |  | [Defaults to `undefined`] |
| **updateClubRequest** | [UpdateClubRequest](UpdateClubRequest.md) | Fields to update | [Optional] |

### Return type

[**GetClubs200ResponseInner**](GetClubs200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Club updated. |  -  |
| **404** | Club not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateClubMembership

> GetClubMemberships200ResponseInner updateClubMembership(clubId, studentId, updateClubMembershipRequest)

Update club membership

Updates a member\&#39;s role.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from '';
import type { UpdateClubMembershipOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClubsApi(config);

  const body = {
    // number
    clubId: 56,
    // number
    studentId: 56,
    // UpdateClubMembershipRequest | Membership update parameters (optional)
    updateClubMembershipRequest: ...,
  } satisfies UpdateClubMembershipOperationRequest;

  try {
    const data = await api.updateClubMembership(body);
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
| **clubId** | `number` |  | [Defaults to `undefined`] |
| **studentId** | `number` |  | [Defaults to `undefined`] |
| **updateClubMembershipRequest** | [UpdateClubMembershipRequest](UpdateClubMembershipRequest.md) | Membership update parameters | [Optional] |

### Return type

[**GetClubMemberships200ResponseInner**](GetClubMemberships200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Club membership updated. |  -  |
| **404** | Club membership not found. |  -  |
| **409** | Membership is already in the requested role. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

