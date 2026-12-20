<?php

use App\Http\Controllers\Frontend\AdController;
use App\Http\Controllers\Frontend\ArchiveController;
use App\Http\Controllers\Frontend\ArticleController;
use App\Http\Controllers\Frontend\CommentController;
use App\Http\Controllers\Frontend\CategoryController;
use App\Http\Controllers\Frontend\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('page.show');

Route::get('/article/{slug}', [ArticleController::class, 'show'])->name('article.show');
Route::get('/category/{name}', [CategoryController::class, 'show'])->name('category.show');
Route::get('/page/{slug}', [\App\Http\Controllers\Frontend\PageController::class, 'show'])->name('page.static');
Route::get('/archive', [ArchiveController::class, 'index'])->name('archive');
Route::get('/archive/dates', [ArchiveController::class, 'dates'])->name('archive.dates');
Route::get('/api/articles', [ArticleController::class, 'index'])->name('article.index');


Route::post('/article/{slug}/comments', [CommentController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('article.comments.store');

Route::get('/ads/{ad}/click', [AdController::class, 'click'])->name('ads.click');
Route::post('/ads/{ad}/view', [AdController::class, 'view'])->middleware('throttle:60,1')->name('ads.view');
