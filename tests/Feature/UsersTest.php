<?php

use App\Models\Session;
use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->adminRole = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
    Role::firstOrCreate(['name' => 'user', 'guard_name' => 'web']);

    $this->admin = User::factory()->create();
    $this->admin->assignRole($this->adminRole);
});

test('admin can view the users index page', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($this->admin)
        ->get(route('users.index'));

    $response->assertOk();

    $response->assertInertia(fn (Assert $page) => $page
        ->component('users/index')
        ->has('users.data', 1, fn (Assert $userResource) => $userResource
            ->where('id', $user->id)
            ->etc()
        )
    );
});

test('non-admin users cannot view the users index page', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get(route('users.index'))
        ->assertForbidden();
});

test('admin can view the create user form with empty roles', function () {
    $response = $this
        ->actingAs($this->admin)
        ->get(route('users.create'));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->component('users/form')
        ->where('user.roles', [])
        ->where('page_meta.title', 'Create new user')
        ->etc()
    );
});

test('admin can create a user with a role', function () {
    $response = $this
        ->actingAs($this->admin)
        ->post(route('users.store'), [
            'name' => 'New User',
            'email' => 'newuser@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'roles' => [$this->adminRole->id],
        ]);

    $response->assertRedirect();

    $user = User::where('email', 'newuser@example.com')->first();
    expect($user->hasRole('admin'))->toBeTrue();
});

test('admin can create a user without a role', function () {
    $response = $this
        ->actingAs($this->admin)
        ->post(route('users.store'), [
            'name' => 'New User',
            'email' => 'newuser@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'roles' => [],
        ]);

    $response->assertRedirect();

    $user = User::where('email', 'newuser@example.com')->first();
    expect($user->roles)->toHaveCount(0);
});

test('non-admin users cannot create a user', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('users.store'), [
            'name' => 'New User',
            'email' => 'newuser@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'roles' => [],
        ])
        ->assertForbidden();
});

test('admin can view the edit user form with pre-selected roles', function () {
    $user = User::factory()->create();
    $user->assignRole($this->adminRole);

    $response = $this
        ->actingAs($this->admin)
        ->get(route('users.edit', $user));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->component('users/form')
        ->where('user.id', $user->id)
        ->where('user.roles', [$this->adminRole->id])
        ->where('page_meta.title', 'Edit user')
        ->etc()
    );
});

test('admin can view the user sessions', function () {
    $user = User::factory()->create();
    $lastActivity = now()->timestamp;

    Session::forceCreate([
        'id' => (string) Str::uuid(),
        'user_id' => $user->id,
        'ip_address' => '127.0.0.1',
        'user_agent' => 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
        'payload' => 'test',
        'last_activity' => $lastActivity,
    ]);

    $response = $this
        ->actingAs($this->admin)
        ->get(route('users.show', $user));

    $response->assertOk();

    $response->assertInertia(fn (Assert $page) => $page
        ->component('users/show')
        ->has('sessions', 1)
        ->where('sessions.0.ip_address', '127.0.0.1')
        ->where('sessions.0.browser', 'Chrome')
        ->where('sessions.0.device', 'Macintosh')
        ->where('sessions.0.platform', 'OS X')
        ->where('sessions.0.last_activity', Carbon::createFromTimestamp($lastActivity)->format('d M j, Y g:i A'))
    );
});

test('admin can update a user', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($this->admin)
        ->put(route('users.update', $user), [
            'name' => 'Updated User',
            'email' => 'updated@example.com',
            'roles' => [],
        ]);

    $response->assertRedirect(route('users.show', $user));

    expect($user->refresh())
        ->name->toBe('Updated User')
        ->email->toBe('updated@example.com');
});

test('admin can update a user roles', function () {
    $user = User::factory()->create();

    $this->actingAs($this->admin)
        ->put(route('users.update', $user), [
            'name' => $user->name,
            'email' => $user->email,
            'roles' => [$this->adminRole->id],
        ]);

    expect($user->refresh()->hasRole('admin'))->toBeTrue();
});

test('admin can remove a user role on update', function () {
    $user = User::factory()->create();
    $user->assignRole($this->adminRole);

    $this->actingAs($this->admin)
        ->put(route('users.update', $user), [
            'name' => $user->name,
            'email' => $user->email,
            'roles' => [],
        ]);

    expect($user->refresh()->roles)->toHaveCount(0);
});

test('admin can ban a user', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($this->admin)
        ->patch(route('users.ban', $user));

    $response->assertRedirect(route('users.index'));
    expect($user->refresh()->banned_at)->not->toBeNull();
});

test('admin can unban a user', function () {
    $user = User::factory()->create(['banned_at' => now()]);

    $response = $this
        ->actingAs($this->admin)
        ->patch(route('users.unban', $user));

    $response->assertRedirect(route('users.index'));
    expect($user->refresh()->banned_at)->toBeNull();
});

test('admin can delete a user', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($this->admin)
        ->delete(route('users.destroy', $user));

    $response->assertRedirect(route('users.index'));
    $this->assertDatabaseMissing('users', ['id' => $user->id]);
});

test('admin can impersonate a user', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($this->admin)
        ->get(route('impersonate', $user->id));

    $response->assertRedirect('/');

    $this->assertTrue(session()->has('impersonated_by'));
    $this->assertSame($this->admin->id, session('impersonated_by'));
    $this->assertAuthenticatedAs($user);
});
