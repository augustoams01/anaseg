<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateAffiliationStatusRequest;
use App\Models\Affiliation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class AffiliationController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Affiliation::class);

        $search = $request->string('search')->trim()->toString();
        $status = $request->string('status')->trim()->toString();

        return Inertia::render('Admin/Affiliations/Index', [
            'affiliations' => Affiliation::query()
                ->when($search, fn ($query) => $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('cpf', 'like', "%{$search}%")
                        ->orWhere('protocol', 'like', "%{$search}%");
                }))
                ->when($status, fn ($query) => $query->where('status', $status))
                ->latest()
                ->paginate(15)
                ->withQueryString(),
            'filters' => ['search' => $search, 'status' => $status],
            'statuses' => Affiliation::STATUSES,
        ]);
    }

    public function show(Affiliation $affiliation): Response
    {
        $this->authorize('view', $affiliation);

        return Inertia::render('Admin/Affiliations/Show', [
            'affiliation' => $affiliation->load(['reviewer:id,name', 'user:id,name,nickname,email,status']),
            'statuses' => Affiliation::STATUSES,
        ]);
    }

    public function updateStatus(UpdateAffiliationStatusRequest $request, Affiliation $affiliation)
    {
        $data = $request->validated();

        DB::transaction(function () use ($affiliation, $data, $request): void {
            $affiliation->update([
                'status' => $data['status'],
                'review_notes' => $data['review_notes'],
                'reviewed_by' => $request->user()->id,
                'reviewed_at' => now(),
            ]);

            $this->syncMemberAccess($affiliation->fresh(['user']));
        });

        return back()->with('success', 'Solicitação de filiação atualizada.');
    }

    private function syncMemberAccess(Affiliation $affiliation): void
    {
        $user = $affiliation->user;

        if (! $user) {
            return;
        }

        if ($affiliation->status === Affiliation::STATUS_APPROVED) {
            $user->forceFill([
                'status' => 'active',
                'email_verified_at' => $user->email_verified_at ?? now(),
            ])->save();

            $user->assignRole('Associado');

            return;
        }

        if ($user->hasRole('Super Administrador')) {
            return;
        }

        if ($user->hasRole('Associado')) {
            $user->removeRole('Associado');
        }

        $user->forceFill([
            'status' => match ($affiliation->status) {
                Affiliation::STATUS_REJECTED, Affiliation::STATUS_CANCELLED => 'inactive',
                default => 'pending_affiliation',
            },
        ])->save();
    }
}