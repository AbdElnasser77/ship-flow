# Shipment Status Rules

Any change not listed here is not allowed.

## Statuses

| Status          | Meaning                            | Final? |
| --------------- | ---------------------------------- | ------ |
| CREATED         | Business created the shipment      | No     |
| ASSIGNED        | Admin chose a courier              | No     |
| PICKED_UP       | Courier has the package            | No     |
| ON_HOLD         | Shipment is paused                 | No     |
| FAILED_DELIVERY | Courier tried but couldn't deliver | No     |
| DELIVERED       | Customer has the package           | Yes    |
| CANCELLED       | Stopped before pickup              | Yes    |
| RETURNED        | Package went back to the business  | Yes    |

## Allowed changes

| From            | To              | Who             | Condition             |
| --------------- | --------------- | --------------- | --------------------- |
| CREATED         | ASSIGNED        | Admin           | Courier is chosen     |
| CREATED         | CANCELLED       | Business, Admin | -                     |
| ASSIGNED        | PICKED_UP       | Courier         | Has the package       |
| ASSIGNED        | CANCELLED       | Business, Admin | -                     |
| PICKED_UP       | DELIVERED       | Courier         | Cash collected if COD |
| PICKED_UP       | FAILED_DELIVERY | Courier         | Reason is required    |
| FAILED_DELIVERY | PICKED_UP       | ?               | Fewer than 3 attempts |
| FAILED_DELIVERY | RETURNED        | ?               | 3 failed attempts     |
| ?               | ON_HOLD         | ?               | ?                     |
| ON_HOLD         | ?               | ?               | ?                     |
