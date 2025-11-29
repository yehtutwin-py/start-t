<?php

namespace Database\Seeders;

use App\Models\Customer;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class CustomerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create sample customers
        $customers = [
            // Original 5 customers
            [
                'name' => 'John Smith',
                'email' => 'john.smith@example.com',
                'phone' => '+1 (555) 123-4567',
                'nationality' => 'United States',
                'date_of_birth' => '1985-06-15',
                'member_points' => 2500,
            ],
            [
                'name' => 'Maria Garcia',
                'email' => 'maria.garcia@example.com',
                'phone' => '+1 (555) 234-5678',
                'nationality' => 'Spain',
                'date_of_birth' => '1990-03-22',
                'member_points' => 1800,
            ],
            [
                'name' => 'Hiroshi Tanaka',
                'email' => 'hiroshi.tanaka@example.com',
                'phone' => '+81 90-1234-5678',
                'nationality' => 'Japan',
                'date_of_birth' => '1988-11-08',
                'member_points' => 3200,
            ],
            [
                'name' => 'Emma Johnson',
                'email' => 'emma.johnson@example.com',
                'phone' => '+44 7700 900123',
                'nationality' => 'United Kingdom',
                'date_of_birth' => '1992-09-14',
                'member_points' => 950,
            ],
            [
                'name' => 'Pierre Dubois',
                'email' => 'pierre.dubois@example.com',
                'phone' => '+33 6 12 34 56 78',
                'nationality' => 'France',
                'date_of_birth' => '1987-12-03',
                'member_points' => 1650,
            ],
            
            // Additional 30 customers
            [
                'name' => 'Sophie Mueller',
                'email' => 'sophie.mueller@example.com',
                'phone' => '+49 30 12345678',
                'nationality' => 'Germany',
                'date_of_birth' => '1991-04-18',
                'member_points' => 2100,
            ],
            [
                'name' => 'Roberto Silva',
                'email' => 'roberto.silva@example.com',
                'phone' => '+55 11 98765-4321',
                'nationality' => 'Brazil',
                'date_of_birth' => '1984-08-25',
                'member_points' => 2800,
            ],
            [
                'name' => 'Anna Kowalski',
                'email' => 'anna.kowalski@example.com',
                'phone' => '+48 600 123 456',
                'nationality' => 'Poland',
                'date_of_birth' => '1993-01-12',
                'member_points' => 1200,
            ],
            [
                'name' => 'Chen Wei',
                'email' => 'chen.wei@example.com',
                'phone' => '+86 138 0013 8000',
                'nationality' => 'China',
                'date_of_birth' => '1989-07-30',
                'member_points' => 3500,
            ],
            [
                'name' => 'Sarah O\'Connor',
                'email' => 'sarah.oconnor@example.com',
                'phone' => '+353 87 123 4567',
                'nationality' => 'Ireland',
                'date_of_birth' => '1986-11-05',
                'member_points' => 1950,
            ],
            [
                'name' => 'Ahmed Hassan',
                'email' => 'ahmed.hassan@example.com',
                'phone' => '+20 10 1234 5678',
                'nationality' => 'Egypt',
                'date_of_birth' => '1982-02-14',
                'member_points' => 2700,
            ],
            [
                'name' => 'Priya Sharma',
                'email' => 'priya.sharma@example.com',
                'phone' => '+91 98765 43210',
                'nationality' => 'India',
                'date_of_birth' => '1994-05-20',
                'member_points' => 1400,
            ],
            [
                'name' => 'Lars Andersen',
                'email' => 'lars.andersen@example.com',
                'phone' => '+45 12 34 56 78',
                'nationality' => 'Denmark',
                'date_of_birth' => '1983-09-17',
                'member_points' => 2300,
            ],
            [
                'name' => 'Isabella Rossi',
                'email' => 'isabella.rossi@example.com',
                'phone' => '+39 333 123 4567',
                'nationality' => 'Italy',
                'date_of_birth' => '1991-12-08',
                'member_points' => 1750,
            ],
            [
                'name' => 'Viktor Petrov',
                'email' => 'viktor.petrov@example.com',
                'phone' => '+7 916 123 45 67',
                'nationality' => 'Russia',
                'date_of_birth' => '1980-03-11',
                'member_points' => 3100,
            ],
            [
                'name' => 'Olivia Thompson',
                'email' => 'olivia.thompson@example.com',
                'phone' => '+61 400 123 456',
                'nationality' => 'Australia',
                'date_of_birth' => '1995-06-28',
                'member_points' => 800,
            ],
            [
                'name' => 'Carlos Rodriguez',
                'email' => 'carlos.rodriguez@example.com',
                'phone' => '+52 55 1234 5678',
                'nationality' => 'Mexico',
                'date_of_birth' => '1987-10-15',
                'member_points' => 2200,
            ],
            [
                'name' => 'Fatima Al-Zahra',
                'email' => 'fatima.alzahra@example.com',
                'phone' => '+971 50 123 4567',
                'nationality' => 'UAE',
                'date_of_birth' => '1992-04-03',
                'member_points' => 2600,
            ],
            [
                'name' => 'Nils Eriksson',
                'email' => 'nils.eriksson@example.com',
                'phone' => '+46 70 123 45 67',
                'nationality' => 'Sweden',
                'date_of_birth' => '1988-08-22',
                'member_points' => 1900,
            ],
            [
                'name' => 'Yuki Sato',
                'email' => 'yuki.sato@example.com',
                'phone' => '+81 80-1234-5678',
                'nationality' => 'Japan',
                'date_of_birth' => '1996-01-07',
                'member_points' => 1100,
            ],
            [
                'name' => 'Marco Fernandez',
                'email' => 'marco.fernandez@example.com',
                'phone' => '+34 600 123 456',
                'nationality' => 'Spain',
                'date_of_birth' => '1985-11-19',
                'member_points' => 2450,
            ],
            [
                'name' => 'Grace Kim',
                'email' => 'grace.kim@example.com',
                'phone' => '+82 10-1234-5678',
                'nationality' => 'South Korea',
                'date_of_birth' => '1993-07-12',
                'member_points' => 1650,
            ],
            [
                'name' => 'Alexander Volkov',
                'email' => 'alexander.volkov@example.com',
                'phone' => '+7 495 123 45 67',
                'nationality' => 'Russia',
                'date_of_birth' => '1984-05-29',
                'member_points' => 2900,
            ],
            [
                'name' => 'Camila Santos',
                'email' => 'camila.santos@example.com',
                'phone' => '+55 21 98765-4321',
                'nationality' => 'Brazil',
                'date_of_birth' => '1990-09-06',
                'member_points' => 1800,
            ],
            [
                'name' => 'Hans Schmidt',
                'email' => 'hans.schmidt@example.com',
                'phone' => '+49 89 12345678',
                'nationality' => 'Germany',
                'date_of_birth' => '1981-12-24',
                'member_points' => 3300,
            ],
            [
                'name' => 'Aisha Okonkwo',
                'email' => 'aisha.okonkwo@example.com',
                'phone' => '+234 803 123 4567',
                'nationality' => 'Nigeria',
                'date_of_birth' => '1989-03-16',
                'member_points' => 1500,
            ],
            [
                'name' => 'Thomas Anderson',
                'email' => 'thomas.anderson@example.com',
                'phone' => '+47 400 12 345',
                'nationality' => 'Norway',
                'date_of_birth' => '1986-06-21',
                'member_points' => 2100,
            ],
            [
                'name' => 'Lucia Martinez',
                'email' => 'lucia.martinez@example.com',
                'phone' => '+54 11 1234-5678',
                'nationality' => 'Argentina',
                'date_of_birth' => '1994-10-10',
                'member_points' => 1250,
            ],
            [
                'name' => 'David Wilson',
                'email' => 'david.wilson@example.com',
                'phone' => '+1 (416) 123-4567',
                'nationality' => 'Canada',
                'date_of_birth' => '1987-02-28',
                'member_points' => 2350,
            ],
            [
                'name' => 'Amara Diallo',
                'email' => 'amara.diallo@example.com',
                'phone' => '+221 77 123 45 67',
                'nationality' => 'Senegal',
                'date_of_birth' => '1991-08-13',
                'member_points' => 1700,
            ],
            [
                'name' => 'Raj Patel',
                'email' => 'raj.patel@example.com',
                'phone' => '+91 99123 45678',
                'nationality' => 'India',
                'date_of_birth' => '1983-04-09',
                'member_points' => 2800,
            ],
            [
                'name' => 'Elena Popovic',
                'email' => 'elena.popovic@example.com',
                'phone' => '+381 60 123 4567',
                'nationality' => 'Serbia',
                'date_of_birth' => '1992-11-27',
                'member_points' => 1450,
            ],
            [
                'name' => 'Mohammed Al-Rashid',
                'email' => 'mohammed.alrashid@example.com',
                'phone' => '+966 50 123 4567',
                'nationality' => 'Saudi Arabia',
                'date_of_birth' => '1985-07-05',
                'member_points' => 3000,
            ],
            [
                'name' => 'Ingrid Larsson',
                'email' => 'ingrid.larsson@example.com',
                'phone' => '+46 73 123 45 67',
                'nationality' => 'Sweden',
                'date_of_birth' => '1988-12-14',
                'member_points' => 1850,
            ],
            [
                'name' => 'Ryan O\'Sullivan',
                'email' => 'ryan.osullivan@example.com',
                'phone' => '+64 21 123 456',
                'nationality' => 'New Zealand',
                'date_of_birth' => '1995-05-08',
                'member_points' => 900,
            ],
        ];

        foreach ($customers as $customerData) {
            // Create user
            $user = User::create([
                'name' => $customerData['name'],
                'email' => $customerData['email'],
                'phone' => $customerData['phone'],
                'password' => Hash::make('password'),
                'role' => 'customer',
            ]);

            // Create customer profile
            Customer::create([
                'user_id' => $user->id,
                'nationality' => $customerData['nationality'],
                'date_of_birth' => $customerData['date_of_birth'],
                'member_points' => $customerData['member_points'],
            ]);
        }
    }
}
