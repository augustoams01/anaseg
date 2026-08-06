<?php

namespace App\Models;

use Database\Factories\SiteSettingFactory;
use Illuminate\Database\Eloquent\Attributes\UseFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[UseFactory(SiteSettingFactory::class)]
class SiteSetting extends Model
{
    use HasFactory;

    protected $fillable = ['key', 'value', 'group'];

    public static function pairs(string $group = null): array
    {
        return self::query()
            ->when($group, fn ($query) => $query->where('group', $group))
            ->pluck('value', 'key')
            ->all();
    }
}
