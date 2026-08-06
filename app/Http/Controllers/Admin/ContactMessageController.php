<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateContactStatusRequest;
use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactMessageController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', ContactMessage::class);

        $search = $request->string('search')->trim()->toString();
        $status = $request->string('status')->trim()->toString();

        return Inertia::render('Admin/Contacts/Index', [
            'messages' => ContactMessage::query()
                ->when($search, fn ($query) => $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('subject', 'like', "%{$search}%");
                }))
                ->when($status, fn ($query) => $query->where('status', $status))
                ->latest()
                ->paginate(15)
                ->withQueryString(),
            'filters' => ['search' => $search, 'status' => $status],
            'statuses' => ContactMessage::STATUSES,
        ]);
    }

    public function show(ContactMessage $contactMessage): Response
    {
        $this->authorize('view', $contactMessage);

        return Inertia::render('Admin/Contacts/Show', [
            'message' => $contactMessage->load('handler:id,name'),
            'statuses' => ContactMessage::STATUSES,
        ]);
    }

    public function updateStatus(UpdateContactStatusRequest $request, ContactMessage $contactMessage)
    {
        $contactMessage->update([
            'status' => $request->validated('status'),
            'handled_by' => $request->user()->id,
            'handled_at' => now(),
        ]);

        return back()->with('success', 'Status da mensagem atualizado.');
    }
}
