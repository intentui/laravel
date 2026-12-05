<?php

use App\Http\Controllers;
use Illuminate\Support\Facades\Route;

Route::get('dashboard', Controllers\DashboardController::class)->name('dashboard');

Route::resource('users', Controllers\UserController::class);

Route::patch('users/{user}/ban', [Controllers\UserController::class, 'ban'])->name('users.ban');
Route::patch('users/{user}/unban', [Controllers\UserController::class, 'unban'])->name('users.unban');
