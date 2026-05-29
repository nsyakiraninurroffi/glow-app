<?php
namespace App\Http\Controllers;
use App\Models\Routine;
use Illuminate\Http\Request;

class RoutineController extends Controller
{
    public function index() {
        // Mengambil semua data, diurutkan berdasarkan waktu dibuat
        return response()->json(Routine::latest()->get());
    }
}