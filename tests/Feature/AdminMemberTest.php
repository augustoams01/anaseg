<?php

namespace Tests\Feature;

use App\Models\Affiliation;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminMemberTest extends TestCase
{
    use RefreshDatabase;

    public function test_affiliation_approval_grants_member_panel_access(): void
    {
        $this->seed(DatabaseSeeder::class);
        $admin = User::where('email', 'admin@anaseg.org')->firstOrFail();
        $user = User::factory()->create([
            'name' => 'Joao Analista',
            'nickname' => 'joaopendente',
            'email' => 'joao.pendente@example.com',
            'email_verified_at' => null,
            'status' => 'pending_affiliation',
        ]);
        $affiliation = Affiliation::factory()->create([
            'user_id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'status' => Affiliation::STATUS_PENDING,
        ]);

        $this->actingAs($user)
            ->get(route('member.dashboard'))
            ->assertForbidden();

        $this->actingAs($admin)
            ->patch(route('admin.affiliations.status', $affiliation), [
                'status' => Affiliation::STATUS_APPROVED,
                'review_notes' => 'Cadastro aprovado.',
            ])
            ->assertRedirect();

        $user->refresh();
        $affiliation->refresh();

        $this->assertSame(Affiliation::STATUS_APPROVED, $affiliation->status);
        $this->assertSame('active', $user->status);
        $this->assertNotNull($user->email_verified_at);
        $this->assertTrue($user->hasRole('Associado'));

        $this->actingAs($user)
            ->get(route('member.dashboard'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('Member/Dashboard'));
    }

    public function test_non_approved_affiliation_revokes_member_panel_access(): void
    {
        $this->seed(DatabaseSeeder::class);
        $admin = User::where('email', 'admin@anaseg.org')->firstOrFail();
        $user = User::factory()->create([
            'nickname' => 'associadorevogado',
            'status' => 'active',
        ]);
        $user->assignRole('Associado');
        $affiliation = Affiliation::factory()->create([
            'user_id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'status' => Affiliation::STATUS_APPROVED,
        ]);

        $this->actingAs($user)
            ->get(route('member.dashboard'))
            ->assertOk();

        $this->actingAs($admin)
            ->patch(route('admin.affiliations.status', $affiliation), [
                'status' => Affiliation::STATUS_REJECTED,
                'review_notes' => 'Cadastro rejeitado.',
            ])
            ->assertRedirect();

        $user->refresh();
        $affiliation->refresh();

        $this->assertSame(Affiliation::STATUS_REJECTED, $affiliation->status);
        $this->assertSame('inactive', $user->status);
        $this->assertFalse($user->hasRole('Associado'));

        $this->actingAs($user)
            ->get(route('member.dashboard'))
            ->assertForbidden();
    }

    public function test_admin_can_manage_approved_members(): void
    {
        $this->seed(DatabaseSeeder::class);
        $admin = User::where('email', 'admin@anaseg.org')->firstOrFail();
        $user = User::factory()->create([
            'name' => 'Maria Associada',
            'nickname' => 'mariaassociada',
            'email' => 'maria.associada@example.com',
            'status' => 'active',
        ]);
        $user->assignRole('Associado');
        $affiliation = Affiliation::factory()->create([
            'user_id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'cpf' => '529.982.247-25',
            'phone' => '(61) 98888-0000',
            'alternate_phone' => '(61) 3444-4444',
            'zip_code' => '70000-000',
            'state' => 'DF',
            'city' => 'Brasilia',
            'status' => Affiliation::STATUS_APPROVED,
            'reviewed_by' => $admin->id,
            'reviewed_at' => now(),
        ]);

        $this->actingAs($admin)
            ->get(route('admin.members.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Admin/Members/Index')
                ->has('members.data')
            );

        $this->actingAs($admin)
            ->get(route('admin.members.show', $affiliation))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Admin/Members/Show')
                ->where('member.name', 'Maria Associada')
            );

        $this->actingAs($admin)
            ->get(route('admin.members.edit', $affiliation))
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('Admin/Members/Edit'));

        $this->actingAs($admin)
            ->patch(route('admin.members.update', $affiliation), $this->validMemberPayload([
                'name' => 'Maria Associada Editada',
                'email' => 'maria.editada@example.com',
                'nickname' => 'mariaeditada',
            ]))
            ->assertRedirect(route('admin.members.show', $affiliation));

        $affiliation->refresh();
        $user->refresh();

        $this->assertSame('Maria Associada Editada', $affiliation->name);
        $this->assertSame('maria.editada@example.com', $affiliation->email);
        $this->assertSame('Maria Associada Editada', $user->name);
        $this->assertSame('mariaeditada', $user->nickname);
        $this->assertTrue($user->hasRole('Associado'));

        $this->actingAs($admin)
            ->delete(route('admin.members.destroy', $affiliation))
            ->assertRedirect(route('admin.members.index'));

        $this->assertDatabaseMissing('affiliations', ['id' => $affiliation->id]);
        $this->assertDatabaseMissing('users', ['id' => $user->id]);
    }

    private function validMemberPayload(array $overrides = []): array
    {
        return array_merge([
            'category' => 'active',
            'registration_number' => '1234567',
            'admission_year' => '2020',
            'inss_formation' => 'Servico Social',
            'nickname' => 'mariaassociada',
            'email' => 'maria.associada@example.com',
            'user_status' => 'active',
            'name' => 'Maria Associada',
            'birth_date' => '1990-01-01',
            'cpf' => '529.982.247-25',
            'rg' => '123123213',
            'issuing_agency' => 'SSP',
            'phone' => '(61) 98888-0000',
            'alternate_phone' => '(61) 3444-4444',
            'zip_code' => '70000-000',
            'street' => 'Rua Teste',
            'number' => 's/n',
            'complement' => 'Apartamento',
            'neighborhood' => 'Centro',
            'city' => 'Brasilia',
            'state' => 'DF',
            'bio' => 'Sou analista do seguro social e mantenho meu cadastro atualizado.',
            'instagram' => '@mariaassociada',
            'facebook' => 'facebook.com/mariaassociada',
            'x_profile' => '@mariax',
            'linkedin' => 'linkedin.com/in/mariaassociada',
            'how_known' => 'Grupos de WhatsApp',
            'statute_accepted' => true,
            'data_consent_accepted' => true,
            'payroll_discount_authorized' => true,
        ], $overrides);
    }
}