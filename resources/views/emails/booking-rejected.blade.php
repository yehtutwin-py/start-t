<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Cancelled</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
            color: white;
            padding: 30px;
            border-radius: 10px 10px 0 0;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
        }
        .content {
            background: #f9fafb;
            padding: 30px;
            border: 1px solid #e5e7eb;
            border-top: none;
        }
        .status-badge {
            display: inline-block;
            background: #ef4444;
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-weight: 600;
            margin: 20px 0;
        }
        .booking-details {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            border: 1px solid #e5e7eb;
        }
        .detail-row {
            display: flex;
            justify-content: space-between;
            padding: 12px 0;
            border-bottom: 1px solid #f3f4f6;
        }
        .detail-row:last-child {
            border-bottom: none;
        }
        .detail-label {
            font-weight: 600;
            color: #6b7280;
        }
        .detail-value {
            color: #111827;
            font-weight: 500;
        }
        .refund-info {
            background: #fee2e2;
            border-left: 4px solid #ef4444;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
        }
        .footer {
            background: #f9fafb;
            padding: 20px 30px;
            border: 1px solid #e5e7eb;
            border-top: none;
            border-radius: 0 0 10px 10px;
            text-align: center;
            color: #6b7280;
            font-size: 14px;
        }
        .button {
            display: inline-block;
            background: #667eea;
            color: white;
            padding: 12px 30px;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 600;
            margin: 20px 0;
        }
        .price-highlight {
            font-size: 24px;
            font-weight: 700;
            color: #ef4444;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Booking Cancelled</h1>
        <p style="margin: 10px 0 0 0; opacity: 0.9;">We're sorry to see you go</p>
    </div>

    <div class="content">
        <p>Dear {{ $booking->customer->name }},</p>
        
        <p>We regret to inform you that your booking has been cancelled. We understand this may be disappointing, and we apologize for any inconvenience this may cause.</p>

        <div class="status-badge">
            ✕ Cancelled
        </div>

        <div class="booking-details">
            <h2 style="margin-top: 0; color: #111827;">Cancelled Booking Details</h2>
            
            <div class="detail-row">
                <span class="detail-label">Booking ID:</span>
                <span class="detail-value">#{{ $booking->id }}</span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Tour:</span>
                <span class="detail-value">{{ $booking->tour->name }}</span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Tour Dates:</span>
                <span class="detail-value">
                    {{ \Carbon\Carbon::parse($booking->tour->start_date)->format('M d, Y') }} - 
                    {{ \Carbon\Carbon::parse($booking->tour->end_date)->format('M d, Y') }}
                </span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Original Amount:</span>
                <span class="detail-value price-highlight">${{ number_format($booking->total_prices, 2) }}</span>
            </div>
            
            @if($booking->points_discount > 0)
            <div class="detail-row">
                <span class="detail-label">Points Discount:</span>
                <span class="detail-value">-${{ number_format($booking->points_discount, 2) }}</span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Final Amount:</span>
                <span class="detail-value price-highlight">${{ number_format($booking->total_prices - $booking->points_discount, 2) }}</span>
            </div>
            @endif

            @if($booking->points_used > 0)
            <div class="detail-row">
                <span class="detail-label">Points Used:</span>
                <span class="detail-value">{{ number_format($booking->points_used) }} points</span>
            </div>
            @endif
        </div>

        <div class="refund-info">
            <h3 style="margin-top: 0; color: #991b1b;">Refund Information</h3>
            <p style="margin: 5px 0;">
                @if($booking->points_used > 0)
                Your {{ number_format($booking->points_used) }} reward points have been restored to your account.
                @endif
            </p>
            <p style="margin: 5px 0;">
                If you made a payment, our team will process your refund according to our refund policy. You should receive it within 5-7 business days.
            </p>
        </div>

        <h3 style="color: #111827;">Why was my booking cancelled?</h3>
        <p style="color: #4b5563;">
            Bookings may be cancelled for various reasons including:
        </p>
        <ul style="color: #4b5563;">
            <li>Tour unavailability or schedule changes</li>
            <li>Insufficient minimum participants</li>
            <li>Weather or safety concerns</li>
            <li>Payment verification issues</li>
            <li>Customer request</li>
        </ul>

        <p style="color: #4b5563;">
            If you believe this cancellation was made in error or have questions, please contact our customer support team immediately.
        </p>

        <div style="text-align: center;">
            <a href="{{ config('app.url') }}/customer/tours" class="button">Browse Other Tours</a>
        </div>

        <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
            We hope to serve you again in the future. Thank you for your understanding.
        </p>
    </div>

    <div class="footer">
        <p style="margin: 0;">We appreciate your interest in our tours</p>
        <p style="margin: 10px 0 0 0;">Star T&T Travels - Creating Unforgettable Experiences</p>
    </div>
</body>
</html>
