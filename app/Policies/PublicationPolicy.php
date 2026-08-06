<?php

namespace App\Policies;

use App\Models\Publication;
use App\Models\User;

class PublicationPolicy
{
    public function before(User $user): ?bool
    {
        return $user->hasRole('Super Administrador') ? true : null;
    }

    public function viewAny(User $user): bool
    {
        return $user->can('publications.view');
    }

    public function view(?User $user, Publication $publication): bool
    {
        if ($publication->status === Publication::STATUS_PUBLISHED && $publication->published_at?->isPast()) {
            return true;
        }

        return $user?->can('publications.view') ?? false;
    }

    public function create(User $user): bool
    {
        return $user->can('publications.create');
    }

    public function update(User $user, Publication $publication): bool
    {
        return $user->can('publications.update-any')
            || ($user->can('publications.update-own') && $publication->author_id === $user->id);
    }

    public function delete(User $user, Publication $publication): bool
    {
        return $user->can('publications.delete');
    }

    public function restore(User $user, Publication $publication): bool
    {
        return $user->can('publications.delete');
    }

    public function forceDelete(User $user, Publication $publication): bool
    {
        return $user->hasRole('Super Administrador');
    }

    public function publish(User $user, Publication $publication): bool
    {
        return $user->can('publications.publish');
    }

    public function archive(User $user, Publication $publication): bool
    {
        return $user->can('publications.archive');
    }
}
