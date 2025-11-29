<?php

namespace Database\Seeders;

use App\Models\Tour;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class TourSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get current date for realistic tour scheduling
        $now = Carbon::now();
        
        $tours = [
            // CURRENTLY RUNNING TOURS (started recently, ending soon)
            [
                'name' => 'Bangkok to Ayutthaya Ancient Capitals',
                'description' => 'Journey through Thailand\'s rich history from Bangkok to the UNESCO World Heritage site of Ayutthaya. Explore ancient temples, royal palaces, and witness the magnificent ruins of the former Siamese capital. Includes river cruise and traditional Thai lunch.',
                'start_date' => $now->copy()->subDays(3)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(2)->format('Y-m-d'),
                'price' => 1299.00,
                'capacity' => 20,
                'points' => 130,
                'tour_type' => 'cultural',
            ],
            [
                'name' => 'Phuket Island Hopping Adventure',
                'description' => 'Discover the stunning Phi Phi Islands, James Bond Island, and pristine beaches of the Andaman Sea. Snorkel in crystal-clear waters, relax on white sand beaches, and enjoy fresh seafood. Perfect for beach lovers and adventure seekers.',
                'start_date' => $now->copy()->subDays(1)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(4)->format('Y-m-d'),
                'price' => 1899.00,
                'capacity' => 18,
                'points' => 190,
                'tour_type' => 'beach',
            ],
            
            // UPCOMING TOURS (next 2 weeks)
            [
                'name' => 'Chiang Mai Cultural Discovery',
                'description' => 'Immerse yourself in northern Thailand\'s charm. Visit ancient temples like Wat Phra That Doi Suthep, explore traditional night bazaars, learn from hill tribe villages, and enjoy authentic Khao Soi and northern Thai cuisine.',
                'start_date' => $now->copy()->addDays(5)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(10)->format('Y-m-d'),
                'price' => 1599.00,
                'capacity' => 20,
                'points' => 160,
                'tour_type' => 'cultural',
            ],
            [
                'name' => 'Krabi Rock Climbing & Beach Experience',
                'description' => 'Scale the famous limestone cliffs of Railay Beach and explore Krabi\'s stunning coastline. Suitable for beginners and experienced climbers. Includes professional guides, equipment, and beach relaxation time.',
                'start_date' => $now->copy()->addDays(7)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(9)->format('Y-m-d'),
                'price' => 1099.00,
                'capacity' => 12,
                'points' => 110,
                'tour_type' => 'adventure',
            ],
            [
                'name' => 'Bangkok Street Food & Night Market Tour',
                'description' => 'Taste the best of Thai street food on a guided culinary adventure through Bangkok\'s famous night markets. Try Pad Thai, Som Tam, mango sticky rice, and more while exploring Yaowarat (Chinatown) and Asiatique.',
                'start_date' => $now->copy()->addDays(8)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(9)->format('Y-m-d'),
                'price' => 449.00,
                'capacity' => 16,
                'points' => 45,
                'tour_type' => 'food',
            ],
            [
                'name' => 'Khao Yai National Park Wildlife Safari',
                'description' => 'Explore Thailand\'s oldest national park and UNESCO World Heritage site. Spot wild elephants, gibbons, hornbills, and more. Trek through tropical rainforest to stunning waterfalls and enjoy night safari wildlife spotting.',
                'start_date' => $now->copy()->addDays(10)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(12)->format('Y-m-d'),
                'price' => 1399.00,
                'capacity' => 15,
                'points' => 140,
                'tour_type' => 'wildlife',
            ],
            [
                'name' => 'Pai Mountain & Hot Springs Retreat',
                'description' => 'Discover the laid-back mountain town of Pai. Visit Pai Canyon, relax in natural hot springs, explore Tha Pai Hot Springs, see the Memorial Bridge, and enjoy the peaceful countryside surrounded by rice paddies.',
                'start_date' => $now->copy()->addDays(12)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(16)->format('Y-m-d'),
                'price' => 1299.00,
                'capacity' => 12,
                'points' => 130,
                'tour_type' => 'mountain',
            ],
            
            // UPCOMING TOURS (2-4 weeks out)
            [
                'name' => 'Chiang Rai Golden Triangle Explorer',
                'description' => 'Journey to the legendary Golden Triangle where Thailand, Laos, and Myanmar meet. Visit the stunning White Temple (Wat Rong Khun), Blue Temple, Black House Museum, and learn about the region\'s fascinating history.',
                'start_date' => $now->copy()->addDays(18)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(23)->format('Y-m-d'),
                'price' => 1799.00,
                'capacity' => 18,
                'points' => 180,
                'tour_type' => 'cultural',
            ],
            [
                'name' => 'Koh Samui Tropical Paradise',
                'description' => 'Relax on pristine beaches of Koh Samui, visit the famous Big Buddha, explore Ang Thong Marine National Park, and enjoy luxury beachfront accommodation. Includes snorkeling and kayaking adventures.',
                'start_date' => $now->copy()->addDays(20)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(25)->format('Y-m-d'),
                'price' => 2199.00,
                'capacity' => 16,
                'points' => 220,
                'tour_type' => 'beach',
            ],
            [
                'name' => 'Elephant Sanctuary Ethical Experience',
                'description' => 'Spend a meaningful day with rescued elephants at an ethical sanctuary near Chiang Mai. Feed, bathe, and walk with elephants in their natural habitat. Learn about conservation efforts supporting animal welfare.',
                'start_date' => $now->copy()->addDays(21)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(22)->format('Y-m-d'),
                'price' => 599.00,
                'capacity' => 10,
                'points' => 60,
                'tour_type' => 'wildlife',
            ],
            [
                'name' => 'Sukhothai Historical Park Discovery',
                'description' => 'Explore the ancient ruins of Sukhothai, Thailand\'s first capital and UNESCO World Heritage site. Cycle through the historical park, visit Wat Mahathat and Wat Si Chum, and witness stunning Buddha statues and temple architecture.',
                'start_date' => $now->copy()->addDays(24)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(26)->format('Y-m-d'),
                'price' => 1099.00,
                'capacity' => 20,
                'points' => 110,
                'tour_type' => 'cultural',
            ],
            [
                'name' => 'Doi Inthanon Peak & Waterfall Trek',
                'description' => 'Conquer Thailand\'s highest peak at Doi Inthanon National Park. Visit the Royal Twin Pagodas, trek through cloud forests to cascading waterfalls, and explore Hmong hill tribe villages with stunning mountain vistas.',
                'start_date' => $now->copy()->addDays(25)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(28)->format('Y-m-d'),
                'price' => 1499.00,
                'capacity' => 15,
                'points' => 150,
                'tour_type' => 'mountain',
            ],
            
            // TOURS 1-2 MONTHS OUT
            [
                'name' => 'Bangkok Grand Palace & Temple Tour',
                'description' => 'Discover Bangkok\'s iconic landmarks including the Grand Palace, Temple of the Emerald Buddha (Wat Phra Kaew), Wat Pho with its reclining Buddha, and Wat Arun. Experience the heart of Thai culture and architecture.',
                'start_date' => $now->copy()->addDays(35)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(37)->format('Y-m-d'),
                'price' => 899.00,
                'capacity' => 25,
                'points' => 90,
                'tour_type' => 'city',
            ],
            [
                'name' => 'Similan Islands Diving Adventure',
                'description' => 'Dive into the crystal-clear waters of the Similan Islands, one of the world\'s top diving destinations. Experience vibrant coral reefs, tropical fish, and underwater rock formations. Includes diving equipment and certification.',
                'start_date' => $now->copy()->addDays(40)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(44)->format('Y-m-d'),
                'price' => 2499.00,
                'capacity' => 12,
                'points' => 250,
                'tour_type' => 'beach',
            ],
            [
                'name' => 'Northern Thai Cooking Masterclass',
                'description' => 'Learn authentic northern Thai cooking from local chefs in Chiang Mai. Visit organic markets, pick fresh ingredients, and prepare traditional dishes like Khao Soi, Sai Oua, Nam Prik Ong, and mango sticky rice.',
                'start_date' => $now->copy()->addDays(42)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(43)->format('Y-m-d'),
                'price' => 799.00,
                'capacity' => 10,
                'points' => 80,
                'tour_type' => 'food',
            ],
            [
                'name' => 'Meditation & Wellness Temple Retreat',
                'description' => 'Find inner peace at a serene forest temple near Chiang Mai. Participate in guided meditation, yoga sessions, mindfulness workshops with experienced monks, and traditional Thai massage, all surrounded by nature.',
                'start_date' => $now->copy()->addDays(45)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(50)->format('Y-m-d'),
                'price' => 1699.00,
                'capacity' => 14,
                'points' => 170,
                'tour_type' => 'spiritual',
            ],
            [
                'name' => 'Kanchanaburi River Kwai & Erawan Falls',
                'description' => 'Visit the historic Bridge over the River Kwai, explore World War II museums, and swim in the emerald pools of Erawan National Park\'s seven-tiered waterfall. Includes train ride on the Death Railway.',
                'start_date' => $now->copy()->addDays(48)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(50)->format('Y-m-d'),
                'price' => 1199.00,
                'capacity' => 20,
                'points' => 120,
                'tour_type' => 'cultural',
            ],
            [
                'name' => 'Koh Tao Scuba Diving Certification',
                'description' => 'Get PADI certified on the beautiful island of Koh Tao. Learn to dive in warm, clear waters with experienced instructors. Explore coral gardens, shipwrecks, and marine life including turtles and reef sharks.',
                'start_date' => $now->copy()->addDays(52)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(56)->format('Y-m-d'),
                'price' => 2799.00,
                'capacity' => 8,
                'points' => 280,
                'tour_type' => 'beach',
            ],
            [
                'name' => 'Mae Hong Son Loop Motorcycle Adventure',
                'description' => 'Take an epic motorcycle journey through northern Thailand\'s famous Mae Hong Son Loop. Ride winding mountain roads through Pai, Mae Sariang, and Mae Hong Son, visiting caves, viewpoints, and hill tribe villages.',
                'start_date' => $now->copy()->addDays(55)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(62)->format('Y-m-d'),
                'price' => 2299.00,
                'capacity' => 10,
                'points' => 230,
                'tour_type' => 'adventure',
            ],
            [
                'name' => 'Floating Markets of Bangkok & Damnoen Saduak',
                'description' => 'Experience the vibrant floating markets of Bangkok and Damnoen Saduak. Shop from traditional wooden boats, taste local snacks, and witness authentic Thai river life. Early morning departure for best experience.',
                'start_date' => $now->copy()->addDays(58)->format('Y-m-d'),
                'end_date' => $now->copy()->addDays(59)->format('Y-m-d'),
                'price' => 699.00,
                'capacity' => 18,
                'points' => 70,
                'tour_type' => 'cultural',
            ],
        ];

        foreach ($tours as $tour) {
            Tour::create($tour);
        }
    }
}
