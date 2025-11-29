# Rewards Points Payment System

## Overview
Customers can now use their earned reward points to pay for tour bookings, either partially or fully.

## System Configuration

### Points Value
- **1 point = $0.10 USD**
- Configurable in `PaymentController::show()` and `PaymentController::store()`

### How It Works

#### 1. **Earning Points**
- Points are automatically awarded when a booking is created
- Points are stored in `users.points` column
- Each tour has a `points` value that customers earn

#### 2. **Using Points for Payment**
- Customers can use points during the payment process
- Maximum points usable = `floor(booking_total / points_value)`
- Example: $50 booking = maximum 500 points (500 × $0.10 = $50)

#### 3. **Payment Scenarios**

**Scenario A: Full Payment with Points**
- If points_discount >= booking_total_prices
- No payment method or payment proof required
- Booking status automatically set to `confirmed`
- Payment status set to `paid`
- Points deducted immediately

**Scenario B: Partial Payment with Points**
- Points cover part of the cost
- Remaining balance requires payment method + proof
- Payment status set to `pending` (awaits admin approval)
- Points deducted immediately

**Scenario C: No Points Used**
- Standard payment flow
- Payment method + proof required
- Payment status set to `pending`

## Database Schema

### Added Fields to `bookings` table:
```sql
- points_used (integer, default: 0)
- points_discount (decimal(10,2), default: 0)
```

### Migration
```bash
php artisan migrate
```
File: `2025_11_24_131710_add_points_used_to_bookings_table.php`

## Backend Implementation

### PaymentController Methods

#### `show(Booking $booking)`
Returns payment page with:
- `userPoints`: Current user's point balance
- `pointsValue`: How much 1 point is worth ($0.10)
- `booking`: Booking details

#### `store(Request $request, Booking $booking)`
Handles payment submission with points logic:

**Validation:**
```php
- Checks if user has enough points
- Ensures points don't exceed booking amount
- Validates payment proof if partial payment
```

**Transaction:**
```php
- Deducts points from user account
- Updates booking with points_used and points_discount
- Sets appropriate payment_status
- Confirms booking if fully paid with points
```

## Frontend Implementation

### Payment Page Features

1. **Rewards Points Section** (shown if user has points)
   - Display available points balance
   - Checkbox to enable points usage
   - Input field to specify points amount
   - "Use Maximum Points" button
   - Real-time discount calculation

2. **Dynamic Payment Form**
   - Payment method selection (hidden if fully paid with points)
   - Payment proof upload (hidden if fully paid with points)
   - Submit button changes based on payment type

3. **Order Summary**
   - Original tour price
   - Points discount (if applicable)
   - Final amount to pay
   - Visual indicator if fully paid with points

### UI Components

**Points Input:**
```tsx
- Max validation: min(userPoints, maxPointsCanUse)
- Real-time calculation of discount
- Shows discount amount in order summary
```

**Submit Button Text:**
- "Complete Booking with Points" (if finalPrice === 0)
- "Submit Payment" (if finalPrice > 0)

## Usage Flow

### Customer Journey

1. **Customer navigates to payment page**
   ```
   /customer/bookings/{booking}/payment
   ```

2. **Views available points**
   - Sees current points balance
   - Sees max points usable for this booking
   - Sees value of points ($0.10 per point)

3. **Chooses to use points**
   - Enables "Use reward points" checkbox
   - Enters points amount or clicks "Use Maximum Points"
   - Sees real-time discount calculation

4. **Completes payment**
   
   **Option A: Full Points Payment**
   - Enter points >= booking amount
   - Click "Complete Booking with Points"
   - Instant confirmation (no admin review needed)
   
   **Option B: Partial Points Payment**
   - Enter partial points amount
   - Select payment method
   - Upload payment proof for remaining balance
   - Click "Submit Payment"
   - Awaits admin approval

5. **Views booking confirmation**
   - Bookings page shows points used
   - Example: "✓ 250 points used (-$25.00)"

## Code Examples

### Checking Points Balance
```php
$user = Auth::user();
$availablePoints = $user->points; // Get current points
```

### Calculating Discount
```php
$pointsValue = 0.10;
$pointsToUse = 250;
$discount = $pointsToUse * $pointsValue; // $25.00
```

### Deducting Points
```php
$user->decrement('points', $pointsToUse);
```

### Recording Points Usage
```php
$booking->update([
    'points_used' => $pointsToUse,
    'points_discount' => $discount,
    'payment_status' => 'paid',
]);
```

## Security & Validation

### Backend Validation
✅ Verify user has sufficient points
✅ Ensure points don't exceed booking total
✅ Check booking ownership (customer_id === auth user)
✅ Use database transactions for atomic operations
✅ Validate payment proof if partial payment

### Frontend Validation
✅ Max points input validation
✅ Real-time balance checking
✅ Conditional required fields based on payment type
✅ Prevent submission if insufficient points

## Admin Considerations

### Payment Review
- Full points payments: Auto-confirmed (no review needed)
- Partial points payments: Requires admin review
- Payment method will show "points" if fully paid with points

### Refunds
- If booking is cancelled, points should be refunded
- Points refund logic needs to be implemented in cancellation flow

## Testing Checklist

- [ ] User with 0 points sees no rewards section
- [ ] User with points sees rewards section
- [ ] Cannot use more points than available
- [ ] Cannot use more points than booking total
- [ ] Full points payment auto-confirms booking
- [ ] Partial points payment requires payment proof
- [ ] Points are deducted after successful payment
- [ ] Points discount shows in order summary
- [ ] Bookings list shows points used
- [ ] Error handling for insufficient points

## Configuration

To change the points value, update both locations:

**File:** `app/Http/Controllers/Customer/PaymentController.php`
```php
$pointsValue = 0.10; // Change this value
```

Update in both:
- `show()` method (line ~27)
- `store()` method (line ~42)

## Future Enhancements

1. **Points Refund on Cancellation**
   - Return points to user if booking cancelled
   - Implement in cancellation flow

2. **Points Expiration**
   - Add expiration date to points
   - Auto-expire old points

3. **Points History**
   - Track all points transactions
   - Show points earned/spent history

4. **Dynamic Points Value**
   - Store points value in database
   - Allow admin to configure

5. **Points Promotions**
   - Bonus points for certain tours
   - Double points events
