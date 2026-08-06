<?php

namespace Tests\Feature;

use App\Models\Affiliation;
use App\Models\ContactMessage;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminReviewTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_update_contact_status(): void
    {
        $this->seed(DatabaseSeeder::class);
        $admin = User::where('email', 'admin@anaseg.org')->firstOrFail();
        $message = ContactMessage::factory()->create();

        $this->actingAs($admin)
            ->patch(route('admin.contacts.status', $message), ['status' => ContactMessage::STATUS_RESOLVED])
            ->assertRedirect();

        $message->refresh();
        $this->assertSame(ContactMessage::STATUS_RESOLVED, $message->status);
        $this->assertSame($admin->id, $message->handled_by);
    }

    public function test_admin_can_review_affiliation(): void
    {
        $this->seed(DatabaseSeeder::class);
        $admin = User::where('email', 'admin@anaseg.org')->firstOrFail();
        $affiliation = Affiliation::factory()->create();

        $this->actingAs($admin)
            ->patch(route('admin.affiliations.status', $affiliation), [
                'status' => Affiliation::STATUS_UNDER_REVIEW,
                'review_notes' => 'Documentação em análise.',
            ])
            ->assertRedirect();

        $affiliation->refresh();
        $this->assertSame(Affiliation::STATUS_UNDER_REVIEW, $affiliation->status);
        $this->assertSame($admin->id, $affiliation->reviewed_by);
    }
}