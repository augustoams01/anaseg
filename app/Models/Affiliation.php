<?php

namespace App\Models;

use Database\Factories\AffiliationFactory;
use Illuminate\Database\Eloquent\Attributes\UseFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

#[UseFactory(AffiliationFactory::class)]
class Affiliation extends Model
{
    use HasFactory;

    public const STATUS_PENDING = 'pending';
    public const STATUS_UNDER_REVIEW = 'under_review';
    public const STATUS_APPROVED = 'approved';
    public const STATUS_REJECTED = 'rejected';
    public const STATUS_DOCUMENT_PENDING = 'document_pending';
    public const STATUS_CANCELLED = 'cancelled';

    public const STATUSES = [
        self::STATUS_PENDING,
        self::STATUS_UNDER_REVIEW,
        self::STATUS_APPROVED,
        self::STATUS_REJECTED,
        self::STATUS_DOCUMENT_PENDING,
        self::STATUS_CANCELLED,
    ];

    public const CATEGORY_ACTIVE = 'active';
    public const CATEGORY_RETIRED = 'retired';

    public const CATEGORIES = [
        self::CATEGORY_ACTIVE,
        self::CATEGORY_RETIRED,
    ];

    protected $fillable = [
        'protocol',
        'user_id',
        'category',
        'name',
        'cpf',
        'rg',
        'issuing_agency',
        'email',
        'phone',
        'alternate_phone',
        'birth_date',
        'registration_number',
        'admission_year',
        'inss_formation',
        'workplace',
        'zip_code',
        'street',
        'number',
        'complement',
        'neighborhood',
        'state',
        'city',
        'notes',
        'bio',
        'instagram',
        'facebook',
        'x_profile',
        'linkedin',
        'how_known',
        'privacy_accepted',
        'statute_accepted',
        'data_consent_accepted',
        'payroll_discount_authorized',
        'status',
        'reviewed_by',
        'reviewed_at',
        'review_notes',
    ];

    protected function casts(): array
    {
        return [
            'birth_date' => 'date',
            'admission_year' => 'integer',
            'privacy_accepted' => 'boolean',
            'statute_accepted' => 'boolean',
            'data_consent_accepted' => 'boolean',
            'payroll_discount_authorized' => 'boolean',
            'reviewed_at' => 'datetime',
        ];
    }

    public static function generateProtocol(): string
    {
        do {
            $protocol = 'ANASEG-'.now()->format('Ymd').'-'.Str::upper(Str::random(6));
        } while (self::where('protocol', $protocol)->exists());

        return $protocol;
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }
}