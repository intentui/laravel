<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'gravatar' => $this->gravatar,
            'roles' => $this->roles->pluck('name'),
            'email_verified_at' => $this?->email_verified_at?->format('d M j, Y g:i A'),
            'banned_at' => $this->banned_at?->format('d M j, Y g:i A'),
            'created_at' => $this->created_at->format('d M j, Y g:i A'),
            'updated_at' => $this->updated_at->format('d M j, Y g:i A'),
        ];
    }
}
