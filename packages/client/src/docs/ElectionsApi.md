# ElectionsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createElections**](ElectionsApi.md#createelectionsoperation) | **POST** /elections | Create election |
| [**getElectionById**](ElectionsApi.md#getelectionbyid) | **GET** /elections/{electionId} | Get election by ID |
| [**getElections**](ElectionsApi.md#getelections) | **GET** /elections | Get elections |



## createElections

> GetElections200ResponseInner createElections(createElectionsRequest)

Create election

Creates a new election in PENDING state.

### Example

```ts
import {
  Configuration,
  ElectionsApi,
} from '';
import type { CreateElectionsOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ElectionsApi(config);

  const body = {
    // CreateElectionsRequest | Election data (optional)
    createElectionsRequest: ...,
  } satisfies CreateElectionsOperationRequest;

  try {
    const data = await api.createElections(body);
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
| **createElectionsRequest** | [CreateElectionsRequest](CreateElectionsRequest.md) | Election data | [Optional] |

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
| **201** | Elections created. |  -  |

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
| **400** | Election not found. |  -  |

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

