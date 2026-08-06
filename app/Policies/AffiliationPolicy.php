<?php

namespace App\Policies;

use App\Models\Affiliation;
use App\Models\User;

class AffiliationPolicy
{
    public function before(User $user): ?bool
    {
        return $user->hasRole('Super Administrador') ? true : null;
    }

    public function viewAny(User $user): bool
    {
        return $user->can('affiliations.view');
    }

    public function view(User $user, Affiliation $affiliation): bool
    {
        return $user->can('affiliations.view');
    }

    public function update(User $user, Affiliation $affiliation): bool
    {
        return $user->can('affiliations.review');
    }
}
