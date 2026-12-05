<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Spatie\Permission\Models\Role;

use function Laravel\Prompts\confirm;
use function Laravel\Prompts\info;
use function Laravel\Prompts\password;
use function Laravel\Prompts\text;

class Setup extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:setup';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Setup the application for the first time';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $role = Role::create([
            'name' => 'admin',
        ]);

        $name = text(
            label: 'What is your name?',
            placeholder: 'E.g. Irsyad A. Panjaitan',
            required: true,
            hint: 'This will be displayed on your profile.'
        );

        $email = text(
            label: 'What is your email address?',
            placeholder: 'E.g. you@domain.com',
            required: true,
            hint: 'This will be used for logging in.'
        );

        $password = password(
            label: 'Set a password for your account',
            placeholder: 'Your password',
            required: true,
            hint: 'Make sure to remember this password.'
        );

        User::create([
            'name' => $name,
            'email' => $email,
            'password' => bcrypt($password),
        ])->assignRole($role);

        $confirmed = confirm(
            label: 'Do you want to generate 50 sample users?',
        );

        if ($confirmed) {
            User::factory(50)->create();
        }

        info('Setup completed successfully! You can now log in with your credentials.');

    }
}
