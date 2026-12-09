<?php

use App\Http\Controllers\ApprovalPengajuanController;
use App\Http\Controllers\MuzakiController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::resource('users', UserController::class)->except(['show']);
    Route::resource('products', ProductController::class)->except(['show']);

    Route::post('muzaki/import', [MuzakiController::class, 'import'])->name('muzaki.import');
    Route::resource('muzaki', MuzakiController::class)->except(['show']);

    Route::post('approval/{approval}/setujui', [ApprovalPengajuanController::class, 'setujui'])->name('approval.setujui');
    Route::post('approval/{approval}/tolak', [ApprovalPengajuanController::class, 'tolak'])->name('approval.tolak');
    Route::get('approval/{pengajuanId}/riwayat', [ApprovalPengajuanController::class, 'riwayat'])->name('approval.riwayat');
    Route::resource('approval', ApprovalPengajuanController::class)->except(['show']);
});

require __DIR__.'/settings.php';