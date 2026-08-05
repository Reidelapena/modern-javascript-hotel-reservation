## Group Members

1. John Rei Dela Pena
2. Kurt Rainier Atienza

## Assigned Responsibilities

### John Rei Dela Pena
**Project Leader and JavaScript Developer**

- Project planning and system integration
- Reservation and billing computations
- Input validation
- Add, view, edit, update, payment, and delete functions
- Search, filter, and sorting functions
- Dashboard and summary computations
- Local storage and JSON implementation
- Final testing and presentation coordination

### Kurt Rainier Atienza
**Front-End Developer and Documentation Assistant**

- HTML page structure
- CSS design and responsive layout
- Form, dashboard, table, and summary interface
- Interface testing and usability checking
- Screenshot preparation
- README documentation
- GitHub repository organization
- Presentation preparation

## Shared Responsibilities

- Planning the system workflow
- Testing all required features
- Debugging errors
- Reviewing the source code
- Creating meaningful GitHub commits
- Preparing and delivering the presentation
- Answering questions about the project

## Main Features

- Hotel reservation dashboard
- Guest and reservation form
- Room-rate and capacity validation
- Additional hotel services
- Discount computation
- Twelve-percent tax computation
- Total-bill and balance computation
- Payment-status determination
- Add reservation
- View reservation details
- Edit and update reservation
- Additional payment processing
- Delete reservation
- Search reservation records
- Filter by room type
- Filter by payment status
- Filter by reservation status
- Sort reservation records
- Reservation summary report
- Most-reserved-room calculation
- Object and JSON demonstration
- JSON export and copying
- Browser local-storage persistence
- Clear-all-reservations function
- Responsive page design

## Room Types

| Room Type | Rate per Night | Maximum Guests |
|---|---:|---:|
| Standard  | ₱1,500.00      | 2 |
| Deluxe    | ₱2,500.00      | 3 |
| Family    | ₱3,500.00      | 5 |
| Suite     | ₱5,000.00      | 6 |

## Additional Services

| Service | Charge |
|---|---:|
| Breakfast Package | ₱350 per guest per night |
| Airport Transfer | ₱1,500 |
| Extra Bed | ₱800 per night |
| Laundry Service | ₱500 |
| Tour Package | ₱2,500 |

## Discount Types

| Discount Type | Rate |
|---|---:|
| None | 0% |
| Senior Citizen | 20% |
| Person with Disability | 20% |
| Corporate Client | 10% |
| Promotional Discount | 5% |

The discount applies only to the room charge.

## Billing Formulas

```text
Room Charge = Rate per Night × Number of Nights

Discount Amount = Room Charge × Discount Rate

Discounted Room Charge = Room Charge − Discount Amount

Subtotal = Discounted Room Charge + Service Charges

Tax Amount = Subtotal × 12%

Total Bill = Subtotal + Tax Amount

Balance = Total Bill − Amount Paid