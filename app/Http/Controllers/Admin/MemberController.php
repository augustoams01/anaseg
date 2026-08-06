<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateMemberRequest;
use App\Models\Affiliation;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class MemberController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorizePermission($request, 'users.view');

        $search = $request->string('search')->trim()->toString();
        $accountStatus = $request->string('account_status')->trim()->toString();

        return Inertia::render('Admin/Members/Index', [
            'members' => Affiliation::query()
                ->with(['user:id,name,nickname,email,status'])
                ->where('status', Affiliation::STATUS_APPROVED)
                ->when($search, fn ($query) => $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('cpf', 'like', "%{$search}%")
                        ->orWhere('registration_number', 'like', "%{$search}%")
                        ->orWhere('protocol', 'like', "%{$search}%");
                }))
                ->when($accountStatus, fn ($query) => $query->whereHas('user', fn ($query) => $query->where('status', $accountStatus)))
                ->latest('reviewed_at')
                ->latest()
                ->paginate(15)
                ->withQueryString(),
            'filters' => ['search' => $search, 'account_status' => $accountStatus],
            'accountStatuses' => ['active', 'inactive'],
        ]);
    }

    public function show(Request $request, Affiliation $affiliation): Response
    {
        $this->authorizePermission($request, 'users.view');
        $this->ensureApprovedMember($affiliation);

        return Inertia::render('Admin/Members/Show', [
            'member' => $affiliation->load(['reviewer:id,name', 'user:id,name,nickname,email,status']),
        ]);
    }

    public function edit(Request $request, Affiliation $affiliation): Response
    {
        $this->authorizePermission($request, 'users.update');
        $this->ensureApprovedMember($affiliation);

        return Inertia::render('Admin/Members/Edit', [
            'member' => $affiliation->load(['user:id,name,nickname,email,status']),
            'categories' => Affiliation::CATEGORIES,
            'accountStatuses' => ['active', 'inactive'],
        ]);
    }

    public function update(UpdateMemberRequest $request, Affiliation $affiliation): RedirectResponse
    {
        $this->ensureApprovedMember($affiliation);
        $data = $request->validated();

        DB::transaction(function () use ($affiliation, $data): void {
            $affiliation->update([
                'category' => $data['category'],
                'registration_number' => $data['registration_number'],
                'admission_year' => $data['admission_year'],
                'inss_formation' => $data['inss_formation'],
                'name' => $data['name'],
                'cpf' => $data['cpf'],
                'rg' => $data['rg'],
                'issuing_agency' => $data['issuing_agency'],
                'email' => $data['email'],
                'phone' => $data['phone'],
                'alternate_phone' => $data['alternate_phone'] ?? null,
                'birth_date' => $data['birth_date'],
                'zip_code' => $data['zip_code'],
                'street' => $data['street'],
                'number' => $data['number'],
                'complement' => $data['complement'] ?? null,
                'neighborhood' => $data['neighborhood'],
                'state' => $data['state'],
                'city' => $data['city'],
                'notes' => $data['bio'],
                'bio' => $data['bio'],
                'instagram' => $data['instagram'] ?? null,
                'facebook' => $data['facebook'] ?? null,
                'x_profile' => $data['x_profile'] ?? null,
                'linkedin' => $data['linkedin'] ?? null,
                'how_known' => $data['how_known'],
                'statute_accepted' => $data['statute_accepted'],
                'data_consent_accepted' => $data['data_consent_accepted'],
                'payroll_discount_authorized' => $data['payroll_discount_authorized'],
            ]);

            $user = $affiliation->user;

            if ($user) {
                $user->forceFill([
                    'name' => $data['name'],
                    'nickname' => $data['nickname'],
                    'email' => $data['email'],
                    'status' => $data['user_status'],
                    'email_verified_at' => $user->email_verified_at ?? now(),
                ])->save();

                if ($data['user_status'] === 'active') {
                    $user->assignRole('Associado');
                } elseif (! $user->hasRole('Super Administrador')) {
                    $user->removeRole('Associado');
                }
            }
        });

        return redirect()->route('admin.members.show', $affiliation)->with('success', 'Associado atualizado com sucesso.');
    }

    public function destroy(Request $request, Affiliation $affiliation): RedirectResponse
    {
        $this->authorizePermission($request, 'users.delete');
        $this->ensureApprovedMember($affiliation);

        DB::transaction(function () use ($affiliation): void {
            $user = $affiliation->user;
            $affiliation->delete();

            if (! $user || $user->hasRole('Super Administrador')) {
                return;
            }

            if ($user->hasRole('Associado')) {
                $user->removeRole('Associado');
            }

            if ($this->canSafelyDeleteUser($user)) {
                $user->delete();

                return;
            }

            $user->forceFill(['status' => 'inactive'])->save();
        });

        return redirect()->route('admin.members.index')->with('success', 'Associado excluído com sucesso.');
    }

    private function authorizePermission(Request $request, string $permission): void
    {
        abort_unless($request->user()?->can($permission), 403);
    }

    private function ensureApprovedMember(Affiliation $affiliation): void
    {
        abort_unless($affiliation->status === Affiliation::STATUS_APPROVED, 404);
    }

    private function canSafelyDeleteUser($user): bool
    {
        return ! $user->publications()->exists()
            && ! $user->media()->exists()
            && ! $user->handledContactMessages()->exists()
            && ! $user->reviewedAffiliations()->exists();
    }
}