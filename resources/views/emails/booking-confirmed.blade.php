<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Confirmed</title>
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
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
            background: #10b981;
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
        .points-info {
            background: #fef3c7;
            border-left: 4px solid #f59e0b;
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
            color: #667eea;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>🎉 Booking Confirmed!</h1>
        <p style="margin: 10px 0 0 0; opacity: 0.9;">Your adventure awaits</p>
    </div>

    <div class="content">
        <p>Dear {{ $booking->customer->name }},</p>
        
        <p>Great news! Your booking has been confirmed. We're excited to have you join us on this amazing journey!</p>

        <div class="status-badge">
            ✓ Confirmed
        </div>

        <div class="booking-details">
            <h2 style="margin-top: 0; color: #111827;">Booking Details</h2>
            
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
                <span class="detail-label">Total Amount:</span>
                <span class="detail-value price-highlight">${{ number_format($booking->total_prices, 2) }}</span>
            </div>

            @if($booking->points_used > 0)
            <div class="detail-row">
                <span class="detail-label">Points Used:</span>
                <span class="detail-value">{{ number_format($booking->points_used) }} points</span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Points Discount:</span>
                <span class="detail-value">-${{ number_format($booking->points_discount, 2) }}</span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Final Amount:</span>
                <span class="detail-value price-highlight">${{ number_format($booking->total_prices - $booking->points_discount, 2) }}</span>
            </div>
            @else
            <div class="detail-row">
                <span class="detail-label">Final Amount:</span>
                <span class="detail-value price-highlight">${{ number_format($booking->total_prices, 2) }}</span>
            </div>
            @endif
            
            <div class="detail-row">
                <span class="detail-label">Booked On:</span>
                <span class="detail-value">{{ $booking->created_at->format('M d, Y') }}</span>
            </div>
        </div>

        @if($booking->points_earned > 0)
        <div class="points-info">
            <strong>🌟 Rewards Points:</strong> You will earn <strong>{{ number_format($booking->points_earned) }} points</strong> upon completion of this tour!
        </div>
        @endif

        <h3 style="color: #111827;">What's Next?</h3>
        <ul style="color: #4b5563;">
            <li>You will receive additional details about the tour closer to the start date</li>
            <li>Please arrive 15 minutes before the tour start time</li>
            <li>Bring comfortable shoes and weather-appropriate clothing</li>
            <li>Don't forget your camera to capture amazing memories!</li>
        </ul>

        <div style="text-align: center;">
            <a href="{{ config('app.url') }}/customer/bookings" class="button">View My Bookings</a>
        </div>

        <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
            If you have any questions or need to make changes to your booking, please don't hesitate to contact us.
        </p>
    </div>

    <div class="footer">
        <p style="margin: 0;">Thank you for choosing our tours!</p>
        <p style="margin: 10px 0 0 0;">Star T&T Travels - Creating Unforgettable Experiences</p>
    </div>
</body>
</html>
