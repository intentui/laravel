<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserRequest;
use App\Http\Resources\UserResource;
use App\Models\Session;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Attributes\Controllers\Authorize;
use Illuminate\Routing\Attributes\Controllers\Middleware;
use Illuminate\Support\Arr;
use Illuminate\Support\Carbon;
use Inertia\Response;
use Jenssegers\Agent\Agent;
use Spatie\Permission\Models\Role;

#[Middleware('auth')]
#[Middleware('verified')]
class UserController extends Controller
{
    #[Authorize('viewAny', User::class)]
    public function index(Request $request, #[CurrentUser] User $currentUser): Response
    {
        $users = User::query()
            ->select('id', 'name', 'email', 'created_at', 'updated_at', 'banned_at', 'email_verified_at', 'avatar')
            ->with('roles:id,name')
            ->whereNot('id', $currentUser->id)
            ->filter($request->only('search'))
            ->latest()
            ->paginate(10)
            ->onEachSide(1)
            ->withQueryString();

        return inertia('users/index', [
            'users' => fn () => UserResource::collection($users),
            'state' => fn () => $request->only('search', 'page'),
        ]);
    }

    #[Authorize('create', User::class)]
    public function create(): Response
    {
        return inertia('users/form', [
            'user' => ['roles' => []],
            'roles' => Role::query()->select('id', 'name')->get(),
            'page_meta' => [
                'title' => 'Create new user',
                'description' => 'Fill in the details to create a new user.',
                'method' => 'post',
                'action' => route('users.store'),
            ],
        ]);
    }

    #[Authorize('create', User::class)]
    public function store(UserRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $user = User::create(
            $request->safe()->only(['name', 'email', 'password'])
        );

        $user->syncRoles(Role::findMany($validated['roles'] ?? []));

        toast('User created successfully.');

        return to_route('users.show', $user);
    }

    #[Authorize('view', 'user')]
    public function show(User $user): Response
    {
        $sessions = Session::query()
            ->whereBelongsTo($user)
            ->latest('last_activity')
            ->get(['id', 'ip_address', 'user_agent', 'last_activity'])
            ->map(fn (Session $session) => $this->sessionDetails($session));

        return inertia('users/show', [
            'user' => $user->load('roles:id,name')->toResource(),
            'sessions' => $sessions,
        ]);
    }

    #[Authorize('update', 'user')]
    public function edit(User $user): Response
    {
        return inertia('users/form', [
            'user' => fn () => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'roles' => $user->roles()->pluck('id'),
            ],
            'roles' => Role::query()->select('id', 'name')->get(),
            'page_meta' => [
                'title' => 'Edit user',
                'description' => 'Update the user details as necessary.',
                'method' => 'put',
                'action' => route('users.update', $user),
            ],
        ]);
    }

    #[Authorize('update', 'user')]
    public function update(UserRequest $request, User $user): RedirectResponse
    {
        $validated = $request->validated();
        $data = Arr::only($validated, ['name', 'email']);

        if (filled($validated['password'] ?? null)) {
            $data['password'] = $validated['password'];
        }

        $user->update($data);
        $user->syncRoles(Role::findMany($validated['roles'] ?? []));

        toast('User updated successfully.');

        return to_route('users.show', $user);
    }

    #[Authorize('delete', 'user')]
    public function destroy(User $user): RedirectResponse
    {
        $user->delete();

        toast('User deleted successfully.');

        return to_route('users.index');
    }

    #[Authorize('update', 'user')]
    public function ban(User $user): RedirectResponse
    {
        $user->update(['banned_at' => now()]);

        toast('User banned successfully.');

        return to_route('users.index');
    }

    #[Authorize('update', 'user')]
    public function unban(User $user): RedirectResponse
    {
        $user->update(['banned_at' => null]);

        toast('User unbanned successfully.');

        return to_route('users.index');
    }

    private function sessionDetails(Session $session): array
    {
        $agent = new Agent;
        $agent->setUserAgent($session->user_agent ?? '');

        $browser = $agent->browser();
        if ($browser === '') {
            $browser = 'Unknown';
        }

        $platform = $agent->platform();
        if ($platform === '') {
            $platform = 'Unknown';
        }

        $device = $agent->device();
        if ($device === '') {
            if ($agent->isDesktop()) {
                $device = 'Desktop';
            } elseif ($agent->isTablet()) {
                $device = 'Tablet';
            } elseif ($agent->isMobile()) {
                $device = 'Mobile';
            } else {
                $device = 'Unknown';
            }
        }

        return [
            'id' => $session->id,
            'ip_address' => $session->ip_address,
            'browser' => $browser,
            'device' => $device,
            'platform' => $platform,
            'last_activity' => Carbon::createFromTimestamp($session->last_activity)
                ->format('d M j, Y g:i A'),
        ];
    }
}
