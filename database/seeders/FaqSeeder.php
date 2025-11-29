<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faqs = [
            [
                'question' => 'How do I book a tour?',
                'answer' => 'Booking a tour is easy! Simply browse our available tours, select the one that interests you, choose your preferred date, and click "Book Now". You\'ll need to create an account or log in to complete your booking. Follow the payment instructions to confirm your reservation.',
                'order' => 1,
                'is_active' => true,
            ],
            [
                'question' => 'What payment methods do you accept?',
                'answer' => 'We accept various payment methods including credit cards (Visa, MasterCard, American Express), debit cards, and bank transfers. You can also use your earned rewards points to pay for bookings either fully or partially. 1 point equals $0.10 USD.',
                'order' => 2,
                'is_active' => true,
            ],
            [
                'question' => 'How do I earn and use rewards points?',
                'answer' => 'You earn rewards points by completing tours. Each tour has a specific point value that you\'ll receive after completion. You can view your current points balance on your profile page. When booking a new tour, you can choose to pay with points (1 point = $0.10 USD), either fully or partially.',
                'order' => 3,
                'is_active' => true,
            ],
            [
                'question' => 'Can I cancel or modify my booking?',
                'answer' => 'Yes, you can cancel or modify your booking. Please contact our customer support team as soon as possible if you need to make changes. Cancellation policies vary depending on how close to the tour date you cancel. Full refunds are typically available for cancellations made at least 14 days before the tour date.',
                'order' => 4,
                'is_active' => true,
            ],
            [
                'question' => 'What should I bring on a tour?',
                'answer' => 'The items you should bring depend on the type of tour. Generally, we recommend comfortable walking shoes, weather-appropriate clothing, sunscreen, a hat, water bottle, and your camera. Specific tour requirements will be listed in the tour details. For adventure tours, additional equipment may be needed, which will be specified in the tour description.',
                'order' => 5,
                'is_active' => true,
            ],
            [
                'question' => 'Are tours suitable for children?',
                'answer' => 'Many of our tours are family-friendly and suitable for children. Each tour listing specifies any age restrictions or requirements. Some adventure tours may have minimum age requirements for safety reasons. Please check the tour details or contact us if you have specific questions about bringing children.',
                'order' => 6,
                'is_active' => true,
            ],
            [
                'question' => 'What happens if the weather is bad?',
                'answer' => 'Tour operations in bad weather depend on the specific tour and weather conditions. For safety reasons, some tours may be postponed or cancelled due to severe weather. In such cases, we will notify you in advance and offer to reschedule your tour or provide a full refund. Light rain typically does not affect most tours.',
                'order' => 7,
                'is_active' => true,
            ],
            [
                'question' => 'Do you offer group discounts?',
                'answer' => 'Yes, we offer special rates for group bookings. Group discounts apply to parties of 10 or more people. Please contact our sales team directly for group booking inquiries and we\'ll provide you with a customized quote. Corporate and educational group discounts are also available.',
                'order' => 8,
                'is_active' => true,
            ],
            [
                'question' => 'Are meals included in the tour price?',
                'answer' => 'Meal inclusions vary by tour. Some full-day tours include lunch, while others may only include snacks and beverages. Each tour description clearly states what is included in the price. If meals are not included, we will provide recommendations for nearby restaurants or dining options.',
                'order' => 9,
                'is_active' => true,
            ],
            [
                'question' => 'How can I contact customer support?',
                'answer' => 'You can reach our customer support team through multiple channels. Use the contact form on our website, email us directly, or call our customer service hotline during business hours (9 AM - 6 PM). We typically respond to emails within 24 hours. For urgent matters on the day of your tour, please call our emergency contact number provided in your booking confirmation.',
                'order' => 10,
                'is_active' => true,
            ],
            [
                'question' => 'What is your refund policy?',
                'answer' => 'Full refunds are available for cancellations made 14+ days before the tour date. Cancellations made 7-13 days before receive a 50% refund. Cancellations made less than 7 days before the tour date are non-refundable. However, you may be able to reschedule to another date subject to availability. Tour cancellations due to weather or operator issues receive full refunds.',
                'order' => 11,
                'is_active' => true,
            ],
            [
                'question' => 'Do I need travel insurance?',
                'answer' => 'While travel insurance is not mandatory, we highly recommend it for all bookings. Travel insurance can protect you against unexpected cancellations, medical emergencies, lost luggage, and other unforeseen circumstances. We can provide recommendations for reputable travel insurance providers if needed.',
                'order' => 12,
                'is_active' => true,
            ],
        ];

        foreach ($faqs as $faq) {
            Faq::create($faq);
        }
    }
}
