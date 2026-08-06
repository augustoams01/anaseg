<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAffiliationRequest;
use App\Models\Affiliation;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;

class AffiliationController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Public/Affiliation');
    }

    public function store(StoreAffiliationRequest $request)
    {
        $data = $request->validated();

        $affiliation = DB::transaction(function () use ($data) {
            $user = User::create([
                'name' => $data['name'],
                'nickname' => $data['nickname'],
                'email' => $data['email'],
                'password' => Hash::make($data['password']),
                'status' => 'pending_affiliation',
            ]);

            unset($data['nickname'], $data['password']);

            return Affiliation::create([
                ...$data,
                'user_id' => $user->id,
                'protocol' => Affiliation::generateProtocol(),
                'workplace' => 'INSS',
                'notes' => $data['bio'],
                'privacy_accepted' => true,
                'status' => Affiliation::STATUS_PENDING,
            ]);
        });

        return back()->with([
            'success' => 'Solicitação de filiação enviada com sucesso. Sua conta foi criada e ficará vinculada à análise administrativa.',
            'protocol' => $affiliation->protocol,
        ]);
    }
}