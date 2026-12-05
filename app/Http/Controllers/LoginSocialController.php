<?php

namespace App\Http\Controllers;

use App\Enums\AuthProvider;
use App\Models\SocialAccount;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Socialite;

class LoginSocialController extends Controller
{
    public function redirect(AuthProvider $authProvider)
    {
        return Socialite::driver($authProvider->value)->redirect();
    }

    public function callback(AuthProvider $authProvider)
    {
        $provider = $authProvider->value;
        $socialUser = Socialite::driver($provider)->user();

        $account = SocialAccount::where('provider', $provider)
            ->where('provider_id', $socialUser->getId())
            ->first();

        if ($account) {
            $account->update([
                'provider_token' => $socialUser->token,
                'provider_refresh_token' => $socialUser->refreshToken ?? null,
            ]);

            $user = $account->user;
        } else {
            $user = User::firstOrCreate(
                ['email' => $socialUser->getEmail()],
                [
                    'name' => $socialUser->getName() ?: $socialUser->getNickname(),
                    'avatar' => $socialUser->getAvatar(),
                ]
            );

            SocialAccount::create([
                'user_id' => $user->id,
                'provider' => $provider,
                'provider_id' => $socialUser->getId(),
                'provider_token' => $socialUser->token,
                'provider_refresh_token' => $socialUser->refreshToken ?? null,
            ]);
        }

        Auth::login($user);

        return redirect()->intended('/');
    }
}
