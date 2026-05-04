
# CreateEscalation201Response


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
`club` | [GetClubs200ResponseInner](GetClubs200ResponseInner.md)

## Example

```typescript
import type { CreateEscalation201Response } from ''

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
  "club": null,
} satisfies CreateEscalation201Response

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreateEscalation201Response
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


