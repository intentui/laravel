<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;

class AuthUserResource extends UserResource
{
    public function toArray(Request $request): array
    {
        return [
            'name' => $this->name,
            'gravatar' => $this->gravatar,
            'email' => $this->email,
            'is_admin' => $this->isAdmin,
        ];
    }
}
