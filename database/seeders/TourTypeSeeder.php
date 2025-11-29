<?php

namespace Database\Seeders;

use App\Models\TourType;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TourTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $tourTypes = [
            [
                'name' => 'Adventure',
                'description' => 'Thrilling outdoor activities and experiences',
                'icon' => 'mountain',
                'color' => 'orange',
                'order' => 1,
            ],
            [
                'name' => 'Cultural',
                'description' => 'Explore history, art, and local traditions',
                'icon' => 'camera',
                'color' => 'purple',
                'order' => 2,
            ],
            [
                'name' => 'Wildlife',
                'description' => 'Discover nature and wildlife in their habitat',
                'icon' => 'trees',
                'color' => 'green',
                'order' => 3,
            ],
            [
                'name' => 'Beach',
                'description' => 'Relax and enjoy coastal destinations',
                'icon' => 'waves',
                'color' => 'blue',
                'order' => 4,
            ],
            [
                'name' => 'Mountain',
                'description' => 'Trek and explore mountainous regions',
                'icon' => 'mountain',
                'color' => 'gray',
                'order' => 5,
            ],
            [
                'name' => 'City Tour',
                'description' => 'Urban exploration and city sightseeing',
                'icon' => 'building',
                'color' => 'yellow',
                'order' => 6,
            ],
            [
                'name' => 'Spiritual',
                'description' => 'Religious and spiritual journeys',
                'icon' => 'star',
                'color' => 'indigo',
                'order' => 7,
            ],
            [
                'name' => 'Food & Culinary',
                'description' => 'Culinary adventures and food experiences',
                'icon' => 'utensils',
                'color' => 'red',
                'order' => 8,
            ],
        ];

        foreach ($tourTypes as $type) {
            TourType::create($type);
        }
    }
}
