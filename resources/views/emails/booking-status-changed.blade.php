<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Status Updated</title>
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
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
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
        .status-change {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            text-align: center;
            border: 2px solid #e5e7eb;
        }
        .status-badge {
            display: inline-block;
            padding: 8px 16px;
            border-radius: 20px;
            font-weight: 600;
            margin: 10px 5px;
            font-size: 14px;
        }
        .status-old {
            background: #f3f4f6;
            color: #6b7280;
            text-decoration: line-through;
        }
        .status-new {
            background: #3b82f6;
            color: white;
        }
        .status-arrow {
            font-size: 24px;
            color: #9ca3af;
            margin: 0 10px;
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
        .info-box {
            background: #dbeafe;
            border-left: 4px solid #3b82f6;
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
    </style>
</head>
<body>
    <div class="header">
        <h1>📢 Booking Status Updated</h1>
        <p style="margin: 10px 0 0 0; opacity: 0.9;">Your booking status has changed</p>
    </div>

    <div class="content">
        <p>Dear {{ $booking->customer->name }},</p>
        
        <p>We wanted to let you know that the status of your booking has been updated.</p>

        <div class="status-change">
            <h3 style="margin-top: 0; color: #111827;">Status Change</h3>
            <div style="display: flex; align-items: center; justify-content: center; flex-wrap: wrap;">
                <span class="status-badge status-old">{{ ucfirst($oldStatus) }}</span>
                <span class="status-arrow">→</span>
                <span class="status-badge status-new">{{ ucfirst($booking->booking_status) }}</span>
            </div>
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
                <span class="detail-value">${{ number_format($booking->total_prices, 2) }}</span>
            </div>
            
            @if($booking->points_discount > 0)
            <div class="detail-row">
                <span class="detail-label">Points Discount:</span>
                <span class="detail-value">-${{ number_format($booking->points_discount, 2) }}</span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Final Amount:</span>
                <span class="detail-value">${{ number_format($booking->total_prices - $booking->points_discount, 2) }}</span>
            </div>
            @endif

            @if($booking->points_used > 0)
            <div class="detail-row">
                <span class="detail-label">Points Used:</span>
                <span class="detail-value">{{ number_format($booking->points_used) }} points</span>
            </div>
            @endif
        </div>

        @if($booking->booking_status === 'completed')
        <div class="info-box">
            <h3 style="margin-top: 0; color: #1e40af;">🎉 Tour Completed!</h3>
            <p style="margin: 5px 0; color: #1e3a8a;">
                Thank you for traveling with us! We hope you had an amazing experience.
            </p>
            @if($booking->points_earned > 0)
            <p style="margin: 5px 0; color: #1e3a8a; font-weight: 600;">
                You've earned {{ number_format($booking->points_earned) }} reward points! Use them on your next booking.
            </p>
            @endif
            <p style="margin: 10px 0 0 0; color: #1e3a8a;">
                We'd love to hear about your experience. Please consider leaving a review!
            </p>
        </div>
        @else
        <div class="info-box">
            <h3 style="margin-top: 0; color: #1e40af;">What does this mean?</h3>
            <p style="margin: 5px 0; color: #1e3a8a;">
                @if($booking->booking_status === 'pending')
                    Your booking is currently under review. We'll confirm availability and send you an update soon.
                @elseif($booking->booking_status === 'confirmed')
                    Your booking is confirmed! Please check your confirmed booking email for details and next steps.
                @elseif($booking->booking_status === 'cancelled')
                    This booking has been cancelled. Please check your cancellation email for refund information.
                @else
                    Your booking status has been updated to {{ $booking->booking_status }}. 
                    If you have any questions, please don't hesitate to contact us.
                @endif
            </p>
        </div>
        @endif

        <div style="text-align: center;">
            <a href="{{ config('app.url') }}/customer/bookings" class="button">View My Bookings</a>
        </div>

        <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
            If you have any questions about this status change, please contact our support team.
        </p>
    </div>

    <div class="footer">
        <p style="margin: 0;">Thank you for choosing us for your travel adventures</p>
        <p style="margin: 10px 0 0 0;">Star T&T Travels - Creating Unforgettable Experiences</p>
    </div>
</body>
</html>
