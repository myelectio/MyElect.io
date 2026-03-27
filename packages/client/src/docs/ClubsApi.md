# ClubsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**addClubMembership**](ClubsApi.md#addclubmembershipoperation) | **POST** /clubs/{clubId}/memberships | Add club membership |
| [**deleteClub**](ClubsApi.md#deleteclub) | **DELETE** /clubs/{clubId} | Delete club by ID |
| [**getClub**](ClubsApi.md#getclub) | **GET** /clubs/{clubId} | Get club by ID |
| [**getClubMemberships**](ClubsApi.md#getclubmemberships) | **GET** /clubs/{clubId}/memberships | Get club memberships |
| [**getClubs**](ClubsApi.md#getclubs) | **GET** /clubs | Get clubs |
| [**updateClub**](ClubsApi.md#updatecluboperation) | **PATCH** /clubs/{clubId} | Update club by ID |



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

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteClub

> GetClubs200ResponseInner deleteClub(clubId)

Delete club by ID

Deletes a club and all associated memberships and elections.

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

