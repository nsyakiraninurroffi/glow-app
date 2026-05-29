<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RoutineController;

Route::get('/routines', [RoutineController::class, 'index']);