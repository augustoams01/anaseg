<?php

namespace App\Models;

use Database\Factories\BoardFactory;
use Illuminate\Database\Eloquent\Attributes\UseFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[UseFactory(BoardFactory::class)]
class Board extends Model
{
    use HasFactory;

    public const TYPE_EXECUTIVE_BOARD = 'executive_board';
    public const TYPE_FISCAL_COUNCIL = 'fiscal_council';
    public const TYPE_EXECUTIVE_COUNCIL = 'executive_council';

    public const TYPES = [
        self::TYPE_EXECUTIVE_BOARD,
        self::TYPE_FISCAL_COUNCIL,
        self::TYPE_EXECUTIVE_COUNCIL,
    ];

    protected $fillable = ['name', 'type', 'description', 'term_start', 'term_end', 'active'];

    protected function casts(): array
    {
        return [
            'term_start' => 'date',
            'term_end' => 'date',
            'active' => 'boolean',
        ];
    }

    public function members(): HasMany
    {
        return $this->hasMany(BoardMember::class)->orderBy('display_order')->orderBy('name');
    }
}
