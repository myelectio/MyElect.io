# NotificationsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**clearNotifications**](NotificationsApi.md#clearnotifications) | **DELETE** /notifications | Clear all notifications |
| [**deleteNotification**](NotificationsApi.md#deletenotification) | **DELETE** /notifications/{notificationId} | Delete notification |
| [**getNotifications**](NotificationsApi.md#getnotifications) | **GET** /notifications | Get notifications |



## clearNotifications

> ClearNotifications200Response clearNotifications()

Clear all notifications

Clears all notifications for the authenticated user.

### Example

```ts
import {
  Configuration,
  NotificationsApi,
} from '';
import type { ClearNotificationsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new NotificationsApi(config);

  try {
    const data = await api.clearNotifications();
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

[**ClearNotifications200Response**](ClearNotifications200Response.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | All notifications cleared. |  -  |
| **400** | Failed to clear notifications. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteNotification

> ClearNotifications200Response deleteNotification(notificationId)

Delete notification

Deletes a single notification belonging to the authenticated user.

### Example

```ts
import {
  Configuration,
  NotificationsApi,
} from '';
import type { DeleteNotificationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new NotificationsApi(config);

  const body = {
    // number
    notificationId: 56,
  } satisfies DeleteNotificationRequest;

  try {
    const data = await api.deleteNotification(body);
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
| **notificationId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**ClearNotifications200Response**](ClearNotifications200Response.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Notification deleted. |  -  |
| **400** | Failed to delete notification. |  -  |
| **403** | Unauthorized. |  -  |
| **404** | Notification not found. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getNotifications

> Array&lt;GetNotifications200ResponseInner&gt; getNotifications(type, limit, cursor)

Get notifications

Returns the authenticated user\&#39;s notifications.

### Example

```ts
import {
  Configuration,
  NotificationsApi,
} from '';
import type { GetNotificationsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new NotificationsApi(config);

  const body = {
    // 'ELECTION_STARTED' | 'RESULTS_AVAILABLE' | 'ESCALATION_APPROVED' | 'ESCALATION_REJECTED' | 'BALLOT_CONFIRMED' (optional)
    type: type_example,
    // number (optional)
    limit: 56,
    // number (optional)
    cursor: 56,
  } satisfies GetNotificationsRequest;

  try {
    const data = await api.getNotifications(body);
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
| **type** | `ELECTION_STARTED`, `RESULTS_AVAILABLE`, `ESCALATION_APPROVED`, `ESCALATION_REJECTED`, `BALLOT_CONFIRMED` |  | [Optional] [Defaults to `undefined`] [Enum: ELECTION_STARTED, RESULTS_AVAILABLE, ESCALATION_APPROVED, ESCALATION_REJECTED, BALLOT_CONFIRMED] |
| **limit** | `number` |  | [Optional] [Defaults to `20`] |
| **cursor** | `number` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;GetNotifications200ResponseInner&gt;**](GetNotifications200ResponseInner.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Notifications found. |  * Link -  <br>  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

