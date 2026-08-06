<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StorePublicationRequest;
use App\Http\Requests\Admin\UpdatePublicationRequest;
use App\Models\Category;
use App\Models\Publication;
use App\Models\Tag;
use App\Services\ContentSanitizer;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PublicationController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Publication::class);

        $search = $request->string('search')->trim()->toString();
        $status = $request->string('status')->trim()->toString();
        $trashed = $request->string('trashed')->trim()->toString();

        $publications = Publication::query()
            ->with(['author:id,name', 'categories:id,name,slug'])
            ->when($trashed === 'with', fn ($query) => $query->withTrashed())
            ->when($trashed === 'only', fn ($query) => $query->onlyTrashed())
            ->when($search, fn ($query) => $query->where(function ($query) use ($search) {
                $query->where('title', 'like', "%{$search}%")
                    ->orWhere('slug', 'like', "%{$search}%")
                    ->orWhere('excerpt', 'like', "%{$search}%");
            }))
            ->when($status, fn ($query) => $query->where('status', $status))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Publications/Index', [
            'publications' => $publications,
            'filters' => ['search' => $search, 'status' => $status, 'trashed' => $trashed],
            'statuses' => Publication::STATUSES,
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', Publication::class);

        return Inertia::render('Admin/Publications/Form', [
            'publication' => null,
            ...$this->formOptions(),
        ]);
    }

    public function store(StorePublicationRequest $request, ContentSanitizer $sanitizer)
    {
        $data = $this->preparedData($request->validated(), $sanitizer);
        $data['author_id'] = $request->user()->id;

        $publication = Publication::create($data);
        $publication->categories()->sync($request->validated('category_ids', []));
        $publication->tags()->sync($request->validated('tag_ids', []));

        return redirect()->route('admin.publications.show', $publication)->with('success', 'Publicação criada com sucesso.');
    }

    public function show(Publication $publication): Response
    {
        $this->authorize('view', $publication);

        return Inertia::render('Admin/Publications/Show', [
            'publication' => $publication->load(['author:id,name', 'categories:id,name,slug', 'tags:id,name,slug']),
        ]);
    }

    public function edit(Publication $publication): Response
    {
        $this->authorize('update', $publication);

        return Inertia::render('Admin/Publications/Form', [
            'publication' => $publication->load(['categories:id', 'tags:id']),
            ...$this->formOptions(),
        ]);
    }

    public function update(UpdatePublicationRequest $request, Publication $publication, ContentSanitizer $sanitizer)
    {
        $publication->update($this->preparedData($request->validated(), $sanitizer, $publication));
        $publication->categories()->sync($request->validated('category_ids', []));
        $publication->tags()->sync($request->validated('tag_ids', []));

        return redirect()->route('admin.publications.show', $publication)->with('success', 'Publicação atualizada com sucesso.');
    }

    public function destroy(Publication $publication)
    {
        $this->authorize('delete', $publication);

        $publication->delete();

        return redirect()->route('admin.publications.index')->with('success', 'Publicação enviada para a lixeira.');
    }

    public function publish(Publication $publication)
    {
        $this->authorize('publish', $publication);

        $publication->update([
            'status' => Publication::STATUS_PUBLISHED,
            'published_at' => $publication->published_at ?? now(),
            'scheduled_at' => null,
        ]);

        return back()->with('success', 'Publicação publicada.');
    }

    public function archive(Publication $publication)
    {
        $this->authorize('archive', $publication);

        $publication->update(['status' => Publication::STATUS_ARCHIVED]);

        return back()->with('success', 'Publicação arquivada.');
    }

    public function restore(string $publication)
    {
        $publication = Publication::withTrashed()->where('slug', $publication)->firstOrFail();
        $this->authorize('restore', $publication);

        $publication->restore();

        return back()->with('success', 'Publicação restaurada.');
    }

    private function preparedData(array $data, ContentSanitizer $sanitizer, ?Publication $publication = null): array
    {
        $data['slug'] = Str::slug($data['slug'] ?: $data['title']);
        $data['content'] = $sanitizer->clean($data['content']);

        if ($data['status'] === Publication::STATUS_PUBLISHED && empty($data['published_at'])) {
            $data['published_at'] = $publication?->published_at ?? now();
        }

        if ($data['status'] !== Publication::STATUS_SCHEDULED) {
            $data['scheduled_at'] = null;
        }

        unset($data['category_ids'], $data['tag_ids']);

        return $data;
    }

    private function formOptions(): array
    {
        return [
            'statuses' => Publication::STATUSES,
            'categories' => Category::query()->where('active', true)->orderBy('name')->get(['id', 'name']),
            'tags' => Tag::query()->orderBy('name')->get(['id', 'name']),
        ];
    }
}
