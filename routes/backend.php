<?php

use App\Http\Controllers\Backend\AdController;
use App\Http\Controllers\Backend\ArticleController;
use App\Http\Controllers\Backend\CategoryController;
use App\Http\Controllers\Backend\CommentController;
use App\Http\Controllers\Backend\DashboardController;
use App\Http\Controllers\Backend\PermissionController;
use App\Http\Controllers\Backend\RoleController;
use App\Http\Controllers\Backend\SiteSettingController;
use App\Http\Controllers\Backend\UserController;
use App\Http\Controllers\Backend\VideoController;
use Illuminate\Support\Facades\Route;

/**
 * Every backend route needs a logged-in, active staff user ("admin" middleware = has a role/permission)
 * AND the specific permission below. Super Admin bypasses the permission checks.
 */
Route::middleware(['auth', 'verified', 'admin'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard')->middleware('permission:dashboard.view');

    // Resource helper: map each action to the permission it needs.
    $crud = fn ($resource, string $perm) => $resource->middlewareFor(['index', 'show'], "permission:{$perm}.view")
        ->middlewareFor(['create', 'store'], "permission:{$perm}.create")
        ->middlewareFor(['edit', 'update'], "permission:{$perm}.edit")
        ->middlewareFor('destroy', "permission:{$perm}.delete");

    Route::post('articles/image', [ArticleController::class, 'uploadImage'])->name('articles.image')->middleware('permission:articles.create');
    $crud(Route::resource('articles', ArticleController::class), 'articles');
    $crud(Route::resource('categories', CategoryController::class), 'categories');
    $crud(Route::resource('ads', AdController::class)->except('show'), 'ads');
    $crud(Route::resource('videos', VideoController::class)->except('show'), 'videos');
    // Shorts reuse the video controller/pages; the type is derived from the route name.
    $crud(Route::resource('shorts', VideoController::class)->except('show')->parameters(['shorts' => 'video']), 'videos');
    $crud(Route::resource('users', UserController::class)->except('show'), 'users');

    Route::get('comments', [CommentController::class, 'index'])->name('comments.index')->middleware('permission:comments.view');
    Route::patch('comments/{comment}', [CommentController::class, 'update'])->name('comments.update')->middleware('permission:comments.moderate');
    Route::post('comments/bulk', [CommentController::class, 'bulk'])->name('comments.bulk')->middleware('permission:comments.moderate');
    Route::delete('comments/{comment}', [CommentController::class, 'destroy'])->name('comments.destroy')->middleware('permission:comments.delete');

    Route::middleware('permission:site-settings.manage')->group(function () {
        Route::resource('pages', \App\Http\Controllers\Backend\PageController::class)->except('show');
        Route::get('site-settings', [SiteSettingController::class, 'edit'])->name('site-settings.edit');
        Route::post('site-settings', [SiteSettingController::class, 'update'])->name('site-settings.update');
    });

    Route::middleware('permission:roles.manage')->group(function () {
        Route::resource('roles', RoleController::class)->except('show');
        Route::get('permissions', [PermissionController::class, 'index'])->name('permissions.index');
        Route::put('permissions', [PermissionController::class, 'update'])->name('permissions.update');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
