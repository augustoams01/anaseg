<?php

use App\Http\Controllers\Admin\AffiliationController as AdminAffiliationController;
use App\Http\Controllers\Admin\ContactMessageController as AdminContactMessageController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\MemberController as AdminMemberController;
use App\Http\Controllers\Admin\PublicationController as AdminPublicationController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Public\AffiliationController;
use App\Http\Controllers\Public\ContactController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\PageController;
use App\Http\Controllers\Public\PublicationController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', HomeController::class)->name('home');
Route::get('/quem-somos', [PageController::class, 'about'])->name('about');
Route::get('/anaseg-club', [PageController::class, 'club'])->name('club');
Route::get('/diretoria-executiva', [PageController::class, 'executiveBoard'])->name('boards.executive');
Route::get('/conselho-fiscal', [PageController::class, 'fiscalCouncil'])->name('boards.fiscal');
Route::get('/conselho-executivo', [PageController::class, 'executiveCouncil'])->name('boards.council');
Route::get('/publicacoes', [PublicationController::class, 'index'])->name('publications.index');
Route::get('/publicacoes/{slug}', [PublicationController::class, 'show'])->name('publications.show');
Route::get('/faq', [PageController::class, 'faq'])->name('faq');
Route::get('/contato', [ContactController::class, 'create'])->name('contact.create');
Route::post('/contato', [ContactController::class, 'store'])->middleware('throttle:6,1')->name('contact.store');
Route::get('/filie-se', [AffiliationController::class, 'create'])->name('affiliation.create');
Route::post('/filie-se', [AffiliationController::class, 'store'])->middleware('throttle:3,10')->name('affiliation.store');
Route::get('/politica-de-privacidade', [PageController::class, 'privacy'])->name('privacy');
Route::get('/termos-de-uso', [PageController::class, 'terms'])->name('terms');

Route::redirect('/dashboard', '/painel')->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/perfil', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::get('/perfil/editar', [ProfileController::class, 'edit'])->name('profile.edit.alias');
    Route::patch('/perfil', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/perfil', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('/perfil/seguranca', fn () => Inertia::render('Profile/Edit', ['mustVerifyEmail' => false, 'status' => session('status')]))->name('profile.security');
});

Route::prefix('painel')
    ->name('admin.')
    ->middleware(['auth', 'verified'])
    ->group(function () {
        Route::get('/', AdminDashboardController::class)
            ->middleware('permission:dashboard.admin.view')
            ->name('dashboard');

        Route::patch('/publicacoes/{publication}/publish', [AdminPublicationController::class, 'publish'])->name('publications.publish');
        Route::patch('/publicacoes/{publication}/archive', [AdminPublicationController::class, 'archive'])->name('publications.archive');
        Route::patch('/publicacoes/{publication}/restore', [AdminPublicationController::class, 'restore'])->name('publications.restore');
        Route::resource('/publicacoes', AdminPublicationController::class)->parameters(['publicacoes' => 'publication'])->names('publications');

        Route::get('/contatos', [AdminContactMessageController::class, 'index'])->name('contacts.index');
        Route::get('/contatos/{contactMessage}', [AdminContactMessageController::class, 'show'])->name('contacts.show');
        Route::patch('/contatos/{contactMessage}/status', [AdminContactMessageController::class, 'updateStatus'])->name('contacts.status');

        Route::resource('/associados', AdminMemberController::class)
            ->parameters(['associados' => 'affiliation'])
            ->names('members')
            ->only(['index', 'show', 'edit', 'update', 'destroy']);

        Route::get('/filiacoes', [AdminAffiliationController::class, 'index'])->name('affiliations.index');
        Route::get('/filiacoes/{affiliation}', [AdminAffiliationController::class, 'show'])->name('affiliations.show');
        Route::patch('/filiacoes/{affiliation}/status', [AdminAffiliationController::class, 'updateStatus'])->name('affiliations.status');
    });

Route::prefix('associado')
    ->name('member.')
    ->middleware(['auth', 'verified', 'role:Associado|Super Administrador', 'approved_member'])
    ->group(function () {
        Route::get('/', fn () => Inertia::render('Member/Dashboard'))->name('dashboard');
        Route::get('/perfil', [ProfileController::class, 'edit'])->name('profile.edit');
        Route::get('/publicacoes', fn () => Inertia::render('Member/Publications/Index'))->name('publications.index');
        Route::get('/documentos', fn () => Inertia::render('Member/Documents/Index'))->name('documents.index');
        Route::get('/enquetes', fn () => Inertia::render('Member/Polls/Index'))->name('polls.index');
        Route::get('/avaliacoes', fn () => Inertia::render('Member/Evaluations/Index'))->name('evaluations.index');
        Route::get('/forum', fn () => Inertia::render('Member/Forum/Index'))->name('forum.index');
        Route::get('/notificacoes', fn () => Inertia::render('Member/Notifications/Index'))->name('notifications.index');
    });

require __DIR__.'/auth.php';
