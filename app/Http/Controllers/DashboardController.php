<?php

namespace App\Http\Controllers;

use Illuminate\Routing\Attributes\Controllers\Middleware;
use Inertia\Response;

#[Middleware('auth')]
#[Middleware('verified')]
class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        return inertia('dashboard/page');
    }
}
