# ShipFlow ERD

PK = the row's unique ID. FK = a link to another table.
Money is stored in piasters (500 EGP = 50000) to avoid rounding errors.

```mermaid
erDiagram
    users ||--o| businesses : "has profile"
    users ||--o| couriers : "has profile"
    businesses ||--o{ addresses : saves
    businesses ||--o{ shipments : creates
    addresses ||--o{ shipments : "pickup"
    addresses ||--o{ shipments : "delivery"
    shipments ||--o{ status_history : records
    users ||--o{ status_history : changes
    shipments ||--o{ assignments : has
    couriers ||--o{ assignments : receives
    shipments ||--o{ attempts : has
    couriers ||--o{ attempts : makes
    shipments ||--o{ payments : has
    users ||--o{ payments : records

    users {
        bigint id PK
        string name
        string email UK
        string password_hash
        string role "ADMIN, BUSINESS, COURIER"
        boolean is_suspended
    }
    businesses {
        bigint id PK
        bigint user_id FK
        string name
        string payout_type "PER_DELIVERY, MONTHLY"
    }
    couriers {
        bigint id PK
        bigint user_id FK
        string phone
    }
    addresses {
        bigint id PK
        bigint business_id FK
        string city
        string street
        string details
    }
    shipments {
        bigint id PK
        bigint business_id FK
        bigint pickup_address_id FK
        bigint delivery_address_id FK
        string customer_name
        string customer_phone
        string status
        string payment_method "COD, PREPAID"
        bigint price
        bigint delivery_fee
        timestamp created_at
    }
    status_history {
        bigint id PK
        bigint shipment_id FK
        bigint changed_by FK
        string from_status
        string to_status
        string reason
        timestamp created_at
    }
    assignments {
        bigint id PK
        bigint shipment_id FK
        bigint courier_id FK
        timestamp assigned_at
        timestamp ended_at "empty while active"
    }
    attempts {
        bigint id PK
        bigint shipment_id FK
        bigint courier_id FK
        string result "DELIVERED, FAILED"
        string failure_reason
        timestamp attempted_at
    }
    payments {
        bigint id PK
        bigint shipment_id FK
        bigint recorded_by FK
        string type "PREPAID, COD_COLLECTED, CASH_HANDOVER, PAYOUT"
        bigint amount
        timestamp created_at
    }
```
