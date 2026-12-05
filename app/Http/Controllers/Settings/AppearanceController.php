<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use Illuminate\Routing\Attributes\Controllers\Middleware;
use Inertia\Inertia;
use Inertia\Response;

#[Middleware('auth')]
class AppearanceController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('settings/appearance');
    }
}
