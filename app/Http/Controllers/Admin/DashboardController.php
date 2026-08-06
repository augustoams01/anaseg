<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Affiliation;
use App\Models\ContactMessage;
use App\Models\Publication;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'metrics' => [
                'users' => User::count(),
                'pendingAffiliations' => Affiliation::where('status', Affiliation::STATUS_PENDING)->count(),
                'publications' => Publication::count(),
                'drafts' => Publication::where('status', Publication::STATUS_DRAFT)->count(),
                'newContacts' => ContactMessage::where('status', ContactMessage::STATUS_NEW)->count(),
            ],
            'recentPublications' => Publication::query()
                ->with('author:id,name')
                ->latest()
                ->take(5)
                ->get(['id', 'title', 'slug', 'status', 'author_id', 'created_at']),
            'recentContacts' => ContactMessage::query()
                ->latest()
                ->take(5)
                ->get(['id', 'name', 'email', 'subject', 'status', 'created_at']),
            'recentAffiliations' => Affiliation::query()
                ->latest()
                ->take(5)
                ->get(['id', 'protocol', 'name', 'state', 'city', 'status', 'created_at']),
        ]);
    }
}
