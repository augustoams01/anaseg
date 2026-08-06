<?php

namespace Tests\Feature;

use App\Models\Publication;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminPublicationTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_cannot_access_admin_publications(): void
    {
        $this->get(route('admin.publications.index'))->assertRedirect(route('login'));
    }

    public function test_user_without_permission_cannot_access_admin_publications(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('admin.publications.index'))
            ->assertForbidden();
    }

    public function test_super_admin_can_create_sanitized_publication(): void
    {
        $this->seed(DatabaseSeeder::class);
        $admin = User::where('email', 'admin@anaseg.org')->firstOrFail();

        $response = $this->actingAs($admin)->post(route('admin.publications.store'), [
            'title' => 'Publicação com conteúdo seguro',
            'slug' => 'publicacao-com-conteudo-seguro',
            'subtitle' => 'Validação de sanitização',
            'excerpt' => 'Resumo da publicação.',
            'content' => '<p>Texto seguro</p><script>alert("xss")</script>',
            'status' => Publication::STATUS_PUBLISHED,
            'external_url' => '',
            'seo_title' => 'Publicação segura',
            'meta_description' => 'Descrição segura.',
            'published_at' => '',
            'scheduled_at' => '',
            'category_ids' => [],
            'tag_ids' => [],
        ]);

        $response->assertRedirect();

        $publication = Publication::where('slug', 'publicacao-com-conteudo-seguro')->firstOrFail();
        $this->assertSame(Publication::STATUS_PUBLISHED, $publication->status);
        $this->assertStringContainsString('<p>Texto seguro</p>', $publication->content);
        $this->assertStringNotContainsString('<script>', $publication->content);
    }
}