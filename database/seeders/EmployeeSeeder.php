<?php

namespace Database\Seeders;

use App\Models\Employee;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class EmployeeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $employees = [
            [
                'name' => 'Sarah Johnson',
                'email' => 'sarah.johnson@ttapp.com',
                'phone' => '+1 (555) 101-2001',
                'position' => 'Tour Manager',
                'hire_date' => '2020-01-15',
            ],
            [
                'name' => 'Michael Chen',
                'email' => 'michael.chen@ttapp.com',
                'phone' => '+1 (555) 101-2002',
                'position' => 'Travel Coordinator',
                'hire_date' => '2020-03-20',
            ],
            [
                'name' => 'Emily Rodriguez',
                'email' => 'emily.rodriguez@ttapp.com',
                'phone' => '+1 (555) 101-2003',
                'position' => 'Customer Service Representative',
                'hire_date' => '2020-06-10',
            ],
            [
                'name' => 'David Thompson',
                'email' => 'david.thompson@ttapp.com',
                'phone' => '+1 (555) 101-2004',
                'position' => 'Operations Manager',
                'hire_date' => '2019-11-05',
            ],
            [
                'name' => 'Lisa Park',
                'email' => 'lisa.park@ttapp.com',
                'phone' => '+1 (555) 101-2005',
                'position' => 'Marketing Specialist',
                'hire_date' => '2021-02-14',
            ],
            [
                'name' => 'James Wilson',
                'email' => 'james.wilson@ttapp.com',
                'phone' => '+1 (555) 101-2006',
                'position' => 'Finance Manager',
                'hire_date' => '2019-08-30',
            ],
            [
                'name' => 'Maria Garcia',
                'email' => 'maria.garcia@ttapp.com',
                'phone' => '+1 (555) 101-2007',
                'position' => 'Tour Guide',
                'hire_date' => '2021-05-18',
            ],
            [
                'name' => 'Robert Kim',
                'email' => 'robert.kim@ttapp.com',
                'phone' => '+1 (555) 101-2008',
                'position' => 'IT Administrator',
                'hire_date' => '2020-09-12',
            ],
            [
                'name' => 'Jennifer Brown',
                'email' => 'jennifer.brown@ttapp.com',
                'phone' => '+1 (555) 101-2009',
                'position' => 'HR Manager',
                'hire_date' => '2019-04-22',
            ],
            [
                'name' => 'Carlos Martinez',
                'email' => 'carlos.martinez@ttapp.com',
                'phone' => '+1 (555) 101-2010',
                'position' => 'Tour Guide',
                'hire_date' => '2021-08-07',
            ],
            [
                'name' => 'Amanda Davis',
                'email' => 'amanda.davis@ttapp.com',
                'phone' => '+1 (555) 101-2011',
                'position' => 'Travel Consultant',
                'hire_date' => '2020-12-03',
            ],
            [
                'name' => 'Kevin Lee',
                'email' => 'kevin.lee@ttapp.com',
                'phone' => '+1 (555) 101-2012',
                'position' => 'Safety Coordinator',
                'hire_date' => '2021-01-25',
            ],
            [
                'name' => 'Nicole Turner',
                'email' => 'nicole.turner@ttapp.com',
                'phone' => '+1 (555) 101-2013',
                'position' => 'Booking Agent',
                'hire_date' => '2020-07-16',
            ],
            [
                'name' => 'Christopher Wang',
                'email' => 'christopher.wang@ttapp.com',
                'phone' => '+1 (555) 101-2014',
                'position' => 'Transportation Manager',
                'hire_date' => '2019-12-11',
            ],
            [
                'name' => 'Rachel Green',
                'email' => 'rachel.green@ttapp.com',
                'phone' => '+1 (555) 101-2015',
                'position' => 'Customer Service Representative',
                'hire_date' => '2021-04-09',
            ],
            [
                'name' => 'Mark Anderson',
                'email' => 'mark.anderson@ttapp.com',
                'phone' => '+1 (555) 101-2016',
                'position' => 'Tour Manager',
                'hire_date' => '2020-10-28',
            ],
            [
                'name' => 'Stephanie Liu',
                'email' => 'stephanie.liu@ttapp.com',
                'phone' => '+1 (555) 101-2017',
                'position' => 'Content Creator',
                'hire_date' => '2021-06-21',
            ],
            [
                'name' => 'Daniel Jackson',
                'email' => 'daniel.jackson@ttapp.com',
                'phone' => '+1 (555) 101-2018',
                'position' => 'Equipment Manager',
                'hire_date' => '2020-04-15',
            ],
            [
                'name' => 'Melissa Taylor',
                'email' => 'melissa.taylor@ttapp.com',
                'phone' => '+1 (555) 101-2019',
                'position' => 'Travel Consultant',
                'hire_date' => '2021-03-12',
            ],
            [
                'name' => 'Andrew Miller',
                'email' => 'andrew.miller@ttapp.com',
                'phone' => '+1 (555) 101-2020',
                'position' => 'Quality Assurance Manager',
                'hire_date' => '2019-09-17',
            ],
        ];

        foreach ($employees as $employeeData) {
            // Create user with employee role
            $user = User::create([
                'name' => $employeeData['name'],
                'email' => $employeeData['email'],
                'phone' => $employeeData['phone'],
                'password' => Hash::make('password'),
                'role' => 'employee',
                'email_verified_at' => now(),
            ]);

            // Create employee profile
            Employee::create([
                'user_id' => $user->id,
                'position' => $employeeData['position'],
                'hire_date' => $employeeData['hire_date'],
            ]);
        }
    }
}
