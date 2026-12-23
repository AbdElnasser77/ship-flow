# ShipFlow: Product Requirements Document

## 1. Goal

ShipFlow is one platform where a shipping company manages its
shipments, deliveries and payments. It replaces disconnected manual
work with one organized, reliable system.

## 2. Problem and target users

Businesses can't easily see where their shipments are, and couriers
have no single place to view and update their deliveries.

- **Admin:** runs the shipping company's daily operations
- **Business:** sends packages to customers
- **Courier:** picks up and delivers packages

### Main features

- Shipment, business and courier management
- Shipment tracking
- Finance: cash collected, fees and payouts
- Notifications
- Reports and analytics

## 3. Roles and permissions

| Role     | Can                                                                     | Cannot                                                |
| -------- | ----------------------------------------------------------------------- | ----------------------------------------------------- |
| Admin    | Manage accounts, assign couriers, confirm cash received, pay businesses | Edit a delivered shipment                             |
| Business | Create, track and cancel its own shipments                              | See other businesses' shipments, assign couriers      |
| Courier  | View and update shipments assigned to them                              | Change the cash amount, see other couriers' shipments |

## 4. One shipment's story

1. Mona's shop creates a 500 EGP cash-on-delivery shipment (CREATED).
2. Admin assigns it to Ahmed, a courier (ASSIGNED).
3. Ahmed collects the package (PICKED_UP).
4. He delivers it and collects 500 EGP (DELIVERED).
5. Ahmed hands over the cash, and Admin confirms receiving it.
6. Admin pays the shop 450 EGP, after a 50 EGP delivery fee.

## 5. Business rules

1. A business can cancel a shipment only before pickup.
2. A shipment has only one assigned courier at a time.
3. A failed delivery must include a reason.
4. After 3 failed attempts, the shipment is returned to the business.
5. When a delivery fails, the responsible party in section 6 pays the
   delivery fee.
6. A business can edit the delivery address after pickup, but not after
   the shipment is delivered or returned.
7. A shipment is either cash on delivery (COD) or prepaid.
8. Each business is paid according to its agreement: after each delivery
   (for an extra fee) or monthly.
9. A courier cannot skip a status. Each shipment follows the order
   CREATED → ASSIGNED → PICKED_UP → DELIVERED.
10. A suspended business cannot create new shipments.
11. If a courier hands over less cash than expected, the business covers
    the difference.

## 6. Failure responsibility

| What went wrong                   | Who is responsible |
| --------------------------------- | ------------------ |
| Customer refuses the shipment     | Business           |
| Customer doesn't answer the phone | Business           |
| Address is invalid                | Business           |
| Courier damages the package       | Shipping company   |
| Wrong package is delivered        | Shipping company   |

## 7. Not in v1

- Live GPS tracking of couriers (tracking is by status only)
- Mobile apps for couriers or businesses
- Online card payments (prepaid shipments are paid to the shipping
  company directly, and Admin records the payment)
- Automatic courier assignment or route planning (Admin assigns manually)
- International shipping
