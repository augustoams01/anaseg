<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Board;
use App\Models\Faq;
use App\Models\SiteSetting;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function about(): Response
    {
        return Inertia::render('Public/About', [
            'settings' => SiteSetting::pairs(),
        ]);
    }

    public function club(): Response
    {
        return Inertia::render('Public/AnasegClub', [
            'settings' => SiteSetting::pairs(),
        ]);
    }

    public function executiveBoard(): Response
    {
        return $this->board(Board::TYPE_EXECUTIVE_BOARD, 'Diretoria Executiva');
    }

    public function fiscalCouncil(): Response
    {
        return $this->board(Board::TYPE_FISCAL_COUNCIL, 'Conselho Fiscal');
    }

    public function executiveCouncil(): Response
    {
        return $this->board(Board::TYPE_EXECUTIVE_COUNCIL, 'Conselho Executivo');
    }

    public function faq(): Response
    {
        return Inertia::render('Public/Faq', [
            'faqs' => Faq::query()
                ->where('active', true)
                ->orderBy('category')
                ->orderBy('display_order')
                ->get(['id', 'question', 'answer', 'category']),
        ]);
    }

    public function privacy(): Response
    {
        return Inertia::render('Public/Legal', [
            'title' => 'Política de Privacidade',
            'body' => SiteSetting::query()->where('key', 'privacy_policy')->value('value')
                ?? 'A ANASEG trata dados pessoais conforme a LGPD, com finalidade específica, controle de acesso e medidas de segurança proporcionais ao serviço prestado.',
        ]);
    }

    public function terms(): Response
    {
        return Inertia::render('Public/Legal', [
            'title' => 'Termos de Uso',
            'body' => SiteSetting::query()->where('key', 'terms_of_use')->value('value')
                ?? 'O uso do portal deve observar a legislação brasileira, a boa-fé, a finalidade institucional da ANASEG e as regras de acesso aplicáveis a cada área.',
        ]);
    }

    private function board(string $type, string $title): Response
    {
        $board = Board::query()
            ->where('type', $type)
            ->where('active', true)
            ->with(['members' => fn ($query) => $query->where('active', true)])
            ->first();

        return Inertia::render('Public/BoardPage', [
            'title' => $title,
            'board' => $board,
        ]);
    }
}