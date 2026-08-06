<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use App\Models\Publication;
use App\Models\SiteSetting;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        $publications = Publication::query()
            ->published()
            ->with(['author:id,name', 'categories:id,name,slug', 'featuredImage:id,path,alt_text'])
            ->latest('published_at')
            ->take(5)
            ->get();

        return Inertia::render('Public/Home', [
            'featuredPublication' => $publications->first(),
            'latestPublications' => $publications->skip(1)->values(),
            'faqs' => Faq::query()
                ->where('active', true)
                ->orderBy('display_order')
                ->take(4)
                ->get(['id', 'question', 'answer', 'category']),
            'settings' => SiteSetting::pairs(),
        ]);
    }
}
