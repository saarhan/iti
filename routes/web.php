<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PostController;

Route::get('/', function () {
    return view('welcome');
});

// applay Authentication Middleware to all Post Routes
Route::middleware(['auth'])->group(function () {
    
    Route::get('/posts', [PostController::class, 'index'])->name('posts.index');
    Route::post('/posts', [PostController::class, 'store'])->name('posts.store');
    Route::get('/posts/list', [PostController::class, 'list'])->name('posts.list');  
    Route::get('/posts/{id}', [PostController::class, 'show'])->name('posts.show');
    Route::delete('/posts/{id}', [PostController::class, 'destroy'])->name('posts.destroy');
    Route::get('/posts/{id}/edit', [PostController::class, 'edit'])->name('posts.edit');  
    Route::put('/posts/{id}', [PostController::class, 'update'])->name('posts.update'); 


Route::put('/posts/{id}/restore', [PostController::class, 'restore'])->name('posts.restore');
Route::get('/posts/list/trashed', [PostController::class, 'trashed'])->name('posts.trashed');
Route::delete('/posts/{id}/force-delete', [PostController::class, 'forceDelete'])->name('posts.forceDelete');
});


// Auth Routes
Auth::routes();


Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');

?>