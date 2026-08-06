<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('nickname')->nullable()->unique()->after('name');
            $table->string('status', 30)->default('active')->after('password');
        });

        Schema::table('affiliations', function (Blueprint $table) {
            $table->foreignId('user_id')->nullable()->after('id')->constrained()->nullOnDelete();
            $table->string('category', 30)->nullable()->after('protocol');
            $table->unsignedSmallInteger('admission_year')->nullable()->after('registration_number');
            $table->string('inss_formation')->nullable()->after('admission_year');
            $table->date('birth_date')->nullable()->after('phone');
            $table->string('rg', 30)->nullable()->after('cpf');
            $table->string('issuing_agency', 40)->nullable()->after('rg');
            $table->string('alternate_phone', 30)->nullable()->after('phone');
            $table->string('zip_code', 12)->nullable()->after('alternate_phone');
            $table->string('street')->nullable()->after('zip_code');
            $table->string('number', 30)->nullable()->after('street');
            $table->string('complement')->nullable()->after('number');
            $table->string('neighborhood')->nullable()->after('complement');
            $table->text('bio')->nullable()->after('notes');
            $table->string('instagram')->nullable()->after('bio');
            $table->string('facebook')->nullable()->after('instagram');
            $table->string('x_profile')->nullable()->after('facebook');
            $table->string('linkedin')->nullable()->after('x_profile');
            $table->string('how_known')->nullable()->after('linkedin');
            $table->boolean('statute_accepted')->default(false)->after('privacy_accepted');
            $table->boolean('data_consent_accepted')->default(false)->after('statute_accepted');
            $table->boolean('payroll_discount_authorized')->default(false)->after('data_consent_accepted');

            $table->index(['category', 'status']);
            $table->index('user_id');
        });
    }

    public function down(): void
    {
        Schema::table('affiliations', function (Blueprint $table) {
            $table->dropIndex(['category', 'status']);
            $table->dropIndex(['user_id']);
            $table->dropConstrainedForeignId('user_id');
            $table->dropColumn([
                'category',
                'admission_year',
                'inss_formation',
                'birth_date',
                'rg',
                'issuing_agency',
                'alternate_phone',
                'zip_code',
                'street',
                'number',
                'complement',
                'neighborhood',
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
        });

        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['nickname']);
            $table->dropColumn(['nickname', 'status']);
        });
    }
};