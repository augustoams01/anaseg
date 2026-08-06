<?php

namespace Tests\Feature;

use App\Models\Affiliation;
use App\Models\ContactMessage;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PublicPortalTest extends TestCase
{
    use RefreshDatabase;

    public function test_homepage_renders_from_database_content(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Public/Home')
                ->has('featuredPublication')
                ->has('latestPublications', 4)
            );
    }


    public function test_anaseg_club_page_renders(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->get(route('club'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Public/AnasegClub')
                ->has('settings')
            );
    }
    public function test_contact_form_persists_message(): void
    {
        $response = $this->post(route('contact.store'), [
            'name' => 'Maria Silva',
            'email' => 'maria@example.com',
            'phone' => '(61) 99999-0000',
            'subject' => 'Atendimento institucional',
            'message' => 'Gostaria de receber informacoes sobre a ANASEG.',
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas(ContactMessage::class, [
            'email' => 'maria@example.com',
            'status' => ContactMessage::STATUS_NEW,
        ]);
    }

    public function test_affiliation_form_creates_protocol_pending_user_and_admin_panel_entry(): void
    {
        $this->seed(DatabaseSeeder::class);

        $response = $this->post(route('affiliation.store'), $this->validAffiliationPayload());

        $response->assertRedirect()->assertSessionHas('protocol');
        $affiliation = Affiliation::where('email', 'joao@example.com')->firstOrFail();

        $this->assertSame(Affiliation::STATUS_PENDING, $affiliation->status);
        $this->assertSame('active', $affiliation->category);
        $this->assertStringStartsWith('ANASEG-', $affiliation->protocol);
        $this->assertDatabaseHas(User::class, [
            'nickname' => 'joaoanalista',
            'email' => 'joao@example.com',
            'status' => 'pending_affiliation',
        ]);

        $admin = User::where('email', 'admin@anaseg.org')->firstOrFail();

        $this->actingAs($admin)
            ->get(route('admin.affiliations.index', ['search' => 'joao@example.com']))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Admin/Affiliations/Index')
                ->where('affiliations.data.0.name', 'Joao Analista')
                ->where('affiliations.data.0.email', 'joao@example.com')
            );
    }

    public function test_affiliation_form_rejects_invalid_payload(): void
    {
        $response = $this->post(route('affiliation.store'), $this->validAffiliationPayload([
            'category' => 'contractor',
            'registration_number' => '12',
            'admission_year' => '1969',
            'nickname' => 'ab',
            'password' => 'abc',
            'email' => 'not-an-email',
            'name' => 'Joao',
            'birth_date' => now()->subYears(10)->toDateString(),
            'cpf' => '123.456.789-00',
            'rg' => '1234',
            'phone' => '(61) 1234-0000',
            'alternate_phone' => '1',
            'zip_code' => '123',
            'city' => 'A',
            'state' => 'ZZ',
            'bio' => 'curto',
            'instagram' => '@',
            'facebook' => 'example.com/joao',
            'x_profile' => '@@bad',
            'linkedin' => 'linkedin.com/company/joao',
            'how_known' => 'Radio',
            'statute_accepted' => '0',
            'data_consent_accepted' => '0',
            'payroll_discount_authorized' => '0',
        ]));

        $response->assertSessionHasErrors([
            'category',
            'registration_number',
            'admission_year',
            'nickname',
            'password',
            'email',
            'name',
            'birth_date',
            'cpf',
            'rg',
            'phone',
            'alternate_phone',
            'zip_code',
            'city',
            'state',
            'bio',
            'instagram',
            'facebook',
            'x_profile',
            'linkedin',
            'how_known',
            'statute_accepted',
            'data_consent_accepted',
            'payroll_discount_authorized',
        ]);
        $this->assertDatabaseCount('affiliations', 0);
        $this->assertDatabaseMissing(User::class, ['email' => 'joao@example.com']);
    }

    private function validAffiliationPayload(array $overrides = []): array
    {
        return array_merge([
            'category' => 'active',
            'registration_number' => '1234567',
            'admission_year' => '2020',
            'inss_formation' => 'Servico Social',
            'nickname' => 'joaoanalista',
            'password' => 'Casinh@24',
            'email' => 'joao@example.com',
            'name' => 'Joao Analista',
            'birth_date' => '2000-02-22',
            'cpf' => '529.982.247-25',
            'rg' => '123123213',
            'issuing_agency' => 'ITEA',
            'phone' => '(61) 98888-0000',
            'alternate_phone' => '(61) 3444-4444',
            'zip_code' => '00000-000',
            'street' => 'Rua Teste',
            'number' => 's/n',
            'complement' => 'Apartamento',
            'neighborhood' => 'Seu Bairro',
            'city' => 'Brasilia',
            'state' => 'DF',
            'bio' => 'Sou analista do seguro social e desejo participar da associacao.',
            'instagram' => '@joao',
            'facebook' => 'facebook.com/joao',
            'x_profile' => '@joaox',
            'linkedin' => 'linkedin.com/in/joao',
            'how_known' => 'Grupos de WhatsApp',
            'statute_accepted' => '1',
            'data_consent_accepted' => '1',
            'payroll_discount_authorized' => '1',
        ], $overrides);
    }
}
