<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('affiliations', function (Blueprint $table) {
            $table->id();
            $table->string('protocol')->unique();
            $table->string('name');
            $table->string('cpf', 14)->unique();
            $table->string('email');
            $table->string('phone');
            $table->string('registration_number')->nullable();
            $table->string('workplace')->nullable();
            $table->string('state', 2);
            $table->string('city');
            $table->text('notes')->nullable();
            $table->boolean('privacy_accepted')->default(false);
            $table->string('status', 30)->default('pending');
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('reviewed_at')->nullable();
            $table->text('review_notes')->nullable();
            $table->timestamps();

            $table->index(['status', 'created_at']);
            $table->index(['state', 'city']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('affiliations');
    }
};
