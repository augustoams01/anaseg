<?php

namespace App\Models;

use Database\Factories\TagFactory;
use Illuminate\Database\Eloquent\Attributes\UseFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

#[UseFactory(TagFactory::class)]
class Tag extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'slug'];

    public function publications(): BelongsToMany
    {
        return $this->belongsToMany(Publication::class);
    }
}
