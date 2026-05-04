
# GetEscalations200ResponseInner


## Properties

Name | Type
------------ | -------------
`id` | number
`createdAt` | Date
`updatedAt` | Date
`studentId` | number
`clubId` | number
`status` | string
`reason` | string
`resolvedById` | number
`resolvedAt` | Date
`student` | [GetEscalations200ResponseInnerStudent](GetEscalations200ResponseInnerStudent.md)
`club` | [GetClubs200ResponseInner](GetClubs200ResponseInner.md)
`resolvedBy` | [GetEscalations200ResponseInnerStudent](GetEscalations200ResponseInnerStudent.md)

## Example

```typescript
import type { GetEscalations200ResponseInner } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "createdAt": null,
  "updatedAt": null,
  "studentId": null,
  "clubId": null,
  "status": null,
  "reason": null,
  "resolvedById": null,
  "resolvedAt": null,
  "student": null,
  "club": null,
  "resolvedBy": null,
} satisfies GetEscalations200ResponseInner

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as GetEscalations200ResponseInner
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


