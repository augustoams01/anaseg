<?php

namespace Database\Seeders;

use App\Models\Affiliation;
use App\Models\Board;
use App\Models\BoardMember;
use App\Models\Category;
use App\Models\Faq;
use App\Models\Media;
use App\Models\Publication;
use App\Models\SiteSetting;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        $permissions = [
            'dashboard.admin.view',
            'publications.view',
            'publications.create',
            'publications.update-own',
            'publications.update-any',
            'publications.delete',
            'publications.publish',
            'publications.archive',
            'categories.manage',
            'tags.manage',
            'media.manage',
            'users.view',
            'users.create',
            'users.update',
            'users.disable',
            'users.delete',
            'roles.manage',
            'permissions.manage',
            'affiliations.view',
            'affiliations.review',
            'affiliations.approve',
            'affiliations.reject',
            'faq.manage',
            'board.manage',
            'polls.create',
            'polls.update',
            'polls.vote',
            'polls.results',
            'forum.view',
            'forum.topic.create',
            'forum.reply.create',
            'forum.moderate',
            'documents.view',
            'documents.manage',
            'settings.manage',
            'audit.view',
            'contacts.view',
            'contacts.update',
        ];

        collect($permissions)->each(fn (string $permission) => Permission::findOrCreate($permission));

        $rolePermissions = [
            'Super Administrador' => $permissions,
            'Administrador' => [
                'dashboard.admin.view', 'publications.view', 'publications.create', 'publications.update-any',
                'publications.delete', 'publications.publish', 'publications.archive', 'categories.manage', 'tags.manage',
                'media.manage', 'users.view', 'users.update', 'users.delete', 'affiliations.view', 'affiliations.review', 'affiliations.approve',
                'affiliations.reject', 'faq.manage', 'board.manage', 'documents.manage', 'settings.manage',
                'contacts.view', 'contacts.update',
            ],
            'Editor' => ['dashboard.admin.view', 'publications.view', 'publications.create', 'publications.update-any', 'publications.publish', 'publications.archive', 'categories.manage', 'tags.manage', 'media.manage', 'faq.manage'],
            'Autor' => ['dashboard.admin.view', 'publications.view', 'publications.create', 'publications.update-own'],
            'Moderador' => ['dashboard.admin.view', 'forum.view', 'forum.moderate'],
            'Diretoria' => ['dashboard.admin.view', 'board.manage', 'documents.view'],
            'Conselho' => ['dashboard.admin.view', 'board.manage', 'documents.view'],
            'Departamento' => ['dashboard.admin.view', 'documents.view'],
            'Associado' => ['documents.view', 'polls.vote', 'forum.view', 'forum.topic.create', 'forum.reply.create'],
        ];

        foreach ($rolePermissions as $roleName => $rolePermissionNames) {
            Role::findOrCreate($roleName)->syncPermissions($rolePermissionNames);
        }

        $admin = User::query()->updateOrCreate(
            ['email' => 'admin@anaseg.org'],
            ['name' => 'Administrador ANASEG', 'password' => Hash::make('password'), 'email_verified_at' => now()]
        );
        $admin->assignRole('Super Administrador');

        $member = User::query()->updateOrCreate(
            ['email' => 'associado@anaseg.org'],
            ['name' => 'Associado ANASEG', 'nickname' => 'associadoanaseg', 'password' => Hash::make('password'), 'email_verified_at' => now(), 'status' => 'active']
        );
        $member->assignRole('Associado');

        $seedMemberAffiliation = Affiliation::query()->firstOrNew(['user_id' => $member->id]);
        $seedMemberAffiliation->fill([
            'protocol' => $seedMemberAffiliation->protocol ?? Affiliation::generateProtocol(),
            'category' => Affiliation::CATEGORY_ACTIVE,
            'name' => $member->name,
            'cpf' => '111.444.777-35',
            'rg' => '1234567',
            'issuing_agency' => 'SSP',
            'email' => $member->email,
            'phone' => '(61) 99999-0000',
            'alternate_phone' => '(61) 3333-0000',
            'birth_date' => '1990-01-01',
            'registration_number' => '7654321',
            'admission_year' => 2020,
            'inss_formation' => 'Serviço Social',
            'workplace' => 'INSS',
            'zip_code' => '70000-000',
            'street' => 'Esplanada dos Ministérios',
            'number' => 's/n',
            'complement' => null,
            'neighborhood' => 'Zona Cívico-Administrativa',
            'state' => 'DF',
            'city' => 'Brasília',
            'notes' => 'Associado seedado para acesso de demonstração.',
            'bio' => 'Associado seedado para acesso de demonstração ao painel do associado.',
            'instagram' => null,
            'facebook' => null,
            'x_profile' => null,
            'linkedin' => null,
            'how_known' => 'Outro',
            'privacy_accepted' => true,
            'statute_accepted' => true,
            'data_consent_accepted' => true,
            'payroll_discount_authorized' => true,
            'status' => Affiliation::STATUS_APPROVED,
            'reviewed_by' => $admin->id,
            'reviewed_at' => now(),
            'review_notes' => 'Cadastro de demonstração aprovado pelo seeder.',
        ])->save();

        $settings = [
            'site_name' => ['ANASEG', 'general'],
            'tagline' => ['Associação Nacional dos Analistas do Seguro Social', 'general'],
            'email' => ['contato@anaseg.org', 'contact'],
            'phone' => ['(61) 98365-0102', 'contact'],
            'address' => ['Setor SHN Q2 BL F - Edifício Executive Office Tower, Brasília - DF', 'contact'],
            'office_hours' => ['Segunda a sexta, 14h às 17h30', 'contact'],
            'members_count' => ['4292', 'stats'],
            'hero_title' => ['Seja bem-vindo ao portal oficial da ANASEG', 'home'],
            'hero_subtitle' => ['A casa dos Analistas do Seguro Social.', 'home'],
            'hero_text' => ['Fique por dentro das publicações, ações institucionais e serviços da associação.', 'home'],
            'privacy_policy' => ['A ANASEG trata os dados pessoais coletados no portal apenas para finalidades institucionais, associativas, de atendimento e cumprimento legal, observando a LGPD e controles de acesso proporcionais.', 'legal'],
            'terms_of_use' => ['Ao utilizar o portal da ANASEG, o usuário concorda em acessar as áreas e informações conforme seu perfil, respeitando a legislação brasileira, a finalidade institucional e as regras de segurança da plataforma.', 'legal'],
        ];

        foreach ($settings as $key => [$value, $group]) {
            SiteSetting::updateOrCreate(['key' => $key], ['value' => $value, 'group' => $group]);
        }

        $categories = collect(['Institucional', 'Carreira', 'INSS', 'Tecnologia', 'Jurídico'])->mapWithKeys(function (string $name) {
            return [$name => Category::updateOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name, 'description' => "Publicações sobre {$name}.", 'active' => true]
            )];
        });

        $tags = collect(['ANASEG', 'Seguro Social', 'Analistas', 'Gestão Previdenciária'])->mapWithKeys(function (string $name) {
            return [$name => Tag::updateOrCreate(['slug' => Str::slug($name)], ['name' => $name])];
        });

        $publicationImages = collect([
            [
                'key' => 'tech',
                'path' => '/images/anaseg-news-tech.png',
                'alt' => 'Analistas avaliando sistemas digitais seguros em ambiente institucional.',
            ],
            [
                'key' => 'career',
                'path' => '/images/anaseg-news-career.png',
                'alt' => 'Reunião institucional sobre valorização da carreira dos Analistas do Seguro Social.',
            ],
            [
                'key' => 'legal',
                'path' => '/images/anaseg-news-legal.png',
                'alt' => 'Análise jurídica de documentos administrativos em ambiente profissional.',
            ],
            [
                'key' => 'localities',
                'path' => '/images/anaseg-news-localities.png',
                'alt' => 'Mapa do Brasil com pontos regionais em tela de planejamento institucional.',
            ],
            [
                'key' => 'negotiation',
                'path' => '/images/anaseg-news-negotiation.png',
                'alt' => 'Mesa de negociação nacional com representantes em reunião formal.',
            ],
        ])->mapWithKeys(function (array $image) use ($admin) {
            $fileName = basename($image['path']);
            $absolutePath = public_path(ltrim($image['path'], '/'));

            return [$image['key'] => Media::query()->updateOrCreate(
                ['path' => $image['path']],
                [
                    'user_id' => $admin->id,
                    'file_name' => $fileName,
                    'original_name' => $fileName,
                    'disk' => 'public',
                    'mime_type' => 'image/png',
                    'extension' => 'png',
                    'size' => file_exists($absolutePath) ? filesize($absolutePath) : 0,
                    'alt_text' => $image['alt'],
                    'caption' => null,
                ]
            )];
        });

        $seedPublications = [
            [
                'title' => 'ANASEG reforça defesa da tecnologia da informação e da segurança do INSS',
                'excerpt' => 'Associação destaca a importância de projetos estratégicos, governança e fortalecimento da tecnologia no serviço previdenciário.',
                'content' => '<p>A ANASEG atua para fortalecer a carreira dos Analistas do Seguro Social e defender a modernização responsável dos serviços previdenciários.</p><p>A pauta de tecnologia, segurança e governança é central para proteger cidadãos, servidores e a administração pública.</p>',
                'category' => 'Tecnologia',
                'image' => 'tech',
            ],
            [
                'title' => 'ANASEG conquista avanços na carreira com emendas e articulação institucional',
                'excerpt' => 'A atuação institucional acompanha pautas legislativas e administrativas relevantes para a categoria.',
                'content' => '<p>A associação acompanha iniciativas de valorização profissional e mantém diálogo permanente com representantes públicos e entidades parceiras.</p>',
                'category' => 'Carreira',
                'image' => 'career',
            ],
            [
                'title' => 'ANASEG cobra revisão de norma administrativa',
                'excerpt' => 'Pedido busca clareza, segurança jurídica e respeito às atribuições dos Analistas do Seguro Social.',
                'content' => '<p>A ANASEG apresentou manifestação técnica para aperfeiçoar normas que impactam a rotina de trabalho da categoria.</p>',
                'category' => 'Jurídico',
                'image' => 'legal',
            ],
            [
                'title' => 'ANASEG mobiliza servidores do INSS pela inclusão em indenização de localidades estratégicas',
                'excerpt' => 'Atuação institucional reforça a defesa de critérios justos para servidores que atuam em localidades estratégicas.',
                'content' => '<p>A ANASEG acompanha a pauta de indenização por exercício em localidades estratégicas e defende tratamento adequado aos Analistas do Seguro Social.</p>',
                'category' => 'Institucional',
                'image' => 'localities',
            ],
            [
                'title' => 'ANASEG participa da 14ª reunião da Mesa Nacional de Negociação',
                'excerpt' => 'Entidade acompanha debates nacionais sobre carreira, condições de trabalho e valorização profissional.',
                'content' => '<p>A participação da ANASEG em espaços de negociação fortalece a representação dos Analistas do Seguro Social e amplia o diálogo institucional.</p>',
                'category' => 'Carreira',
                'image' => 'negotiation',
            ],
        ];

        foreach ($seedPublications as $index => $item) {
            $publication = Publication::withTrashed()->updateOrCreate(
                ['slug' => Str::slug($item['title'])],
                [
                    'title' => $item['title'],
                    'excerpt' => $item['excerpt'],
                    'content' => $item['content'],
                    'author_id' => $admin->id,
                    'status' => Publication::STATUS_PUBLISHED,
                    'published_at' => now()->subDays($index + 1),
                    'seo_title' => $item['title'],
                    'meta_description' => $item['excerpt'],
                    'featured_image_id' => $publicationImages[$item['image']]->id,
                    'og_image_id' => $publicationImages[$item['image']]->id,
                ]
            );

            if ($publication->trashed()) {
                $publication->restore();
            }

            $publication->categories()->sync([$categories[$item['category']]->id]);
            $publication->tags()->sync($tags->pluck('id')->take(2)->all());
        }

        foreach ([
            ['O que é a ANASEG?', 'É a Associação Nacional dos Analistas do Seguro Social, criada para representar, fortalecer e defender os interesses da carreira.', 'Institucional'],
            ['Como posso me filiar?', 'A filiação começa pelo formulário público do portal. Depois, a equipe administrativa analisa a solicitação e registra o andamento.', 'Filiação'],
            ['A área do associado já exige login?', 'Sim. O acesso é protegido por autenticação, sessão e permissões de associado.', 'Acesso'],
        ] as $index => [$question, $answer, $category]) {
            Faq::updateOrCreate(
                ['question' => $question],
                ['answer' => $answer, 'category' => $category, 'display_order' => $index + 1, 'active' => true]
            );
        }

        $board = Board::updateOrCreate(
            ['type' => Board::TYPE_EXECUTIVE_BOARD],
            ['name' => 'Diretoria Executiva', 'description' => 'Representação institucional da ANASEG.', 'active' => true]
        );

        foreach ([
            ['Presidência', 'Representante institucional'],
            ['Vice-Presidência', 'Acompanhamento estratégico'],
        ] as $index => [$position, $bio]) {
            BoardMember::updateOrCreate(
                ['board_id' => $board->id, 'position' => $position],
                ['name' => $position.' ANASEG', 'biography' => $bio, 'display_order' => $index + 1, 'active' => true]
            );
        }
    }
}