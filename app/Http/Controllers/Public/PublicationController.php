<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Publication;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicationController extends Controller
{
    public function index(Request $request): Response
    {
        $search = $request->string('search')->trim()->toString();

        $publications = Publication::query()
            ->published()
            ->with(['author:id,name', 'categories:id,name,slug', 'featuredImage:id,path,alt_text'])
            ->when($search, fn ($query) => $query->where(function ($query) use ($search) {
                $query->where('title', 'like', "%{$search}%")
                    ->orWhere('excerpt', 'like', "%{$search}%");
            }))
            ->latest('published_at')
            ->paginate(9)
            ->withQueryString();

        return Inertia::render('Public/Publications/Index', [
            'publications' => $publications,
            'filters' => ['search' => $search],
        ]);
    }

    public function show(string $slug): Response
    {
        $publication = Publication::query()
            ->published()
            ->with(['author:id,name', 'categories:id,name,slug', 'tags:id,name,slug', 'featuredImage:id,path,alt_text'])
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Public/Publications/Show', [
            'publication' => $publication,
            'related' => Publication::query()
                ->published()
                ->whereKeyNot($publication->id)
                ->latest('published_at')
                ->with(['featuredImage:id,path,alt_text'])
                ->take(3)
                ->get(['id', 'title', 'slug', 'excerpt', 'published_at', 'featured_image_id']),
        ]);
    }
}
