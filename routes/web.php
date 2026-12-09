<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::inertia('/hola', 'hola-mundo', [
    'mensaje' => "Hola Mundo desde laravel + React",
    'autor' => "Isai",

])->name('hola');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__ . '/settings.php';
