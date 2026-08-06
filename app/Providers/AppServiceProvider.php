<?php

namespace App\Providers;

use App\Models\Affiliation;
use App\Models\ContactMessage;
use App\Models\Publication;
use App\Policies\AffiliationPolicy;
use App\Policies\ContactMessagePolicy;
use App\Policies\PublicationPolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        Gate::before(function ($user): ?bool {
            return $user->hasRole('Super Administrador') ? true : null;
        });

        Gate::policy(Publication::class, PublicationPolicy::class);
        Gate::policy(ContactMessage::class, ContactMessagePolicy::class);
        Gate::policy(Affiliation::class, AffiliationPolicy::class);
    }
}
