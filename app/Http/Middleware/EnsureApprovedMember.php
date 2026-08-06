<?php

namespace App\Http\Middleware;

use App\Models\Affiliation;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureApprovedMember
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        abort_unless($user, 403);

        if ($user->hasRole('Super Administrador')) {
            return $next($request);
        }

        $hasApprovedAffiliation = $user->affiliation()
            ->where('status', Affiliation::STATUS_APPROVED)
            ->exists();

        abort_unless(
            $user->status === 'active' && $user->hasRole('Associado') && $hasApprovedAffiliation,
            403,
            'Seu acesso à área do associado depende da aprovação da sua filiação.'
        );

        return $next($request);
    }
}