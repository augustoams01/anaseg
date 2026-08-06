import Button from '@/Components/Button';
import PublicLayout from '@/Layouts/PublicLayout';
import { Head, useForm } from '@inertiajs/react';
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, Send } from 'lucide-react';
import { FormEvent, ReactNode, useMemo, useState } from 'react';

type AffiliationForm = {
    category: string;
    registration_number: string;
    admission_year: string;
    inss_formation: string;
    nickname: string;
    password: string;
    email: string;
    name: string;
    birth_date: string;
    cpf: string;
    rg: string;
    issuing_agency: string;
    phone: string;
    alternate_phone: string;
    zip_code: string;
    street: string;
    number: string;
    complement: string;
    neighborhood: string;
    city: string;
    state: string;
    bio: string;
    instagram: string;
    facebook: string;
    x_profile: string;
    linkedin: string;
    how_known: string;
    statute_accepted: boolean;
    data_consent_accepted: boolean;
    payroll_discount_authorized: boolean;
};

type FormErrors = Partial<Record<keyof AffiliationForm, string>>;

const states = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];

const howKnownOptions = [
    'Grupos de WhatsApp',
    'Google',
    'Instagram',
    'Facebook',
    'LinkedIn',
    'Colegas de trabalho',
    'Evento ou reuniao',
    'Outro',
];

const steps = [
    'Dados Iniciais',
    'Crie Seu Usuario',
    'Dados Pessoais',
    'Dados de Contato',
    'Sobre Voce',
    'Termos',
];

const fieldsByStep: Record<number, (keyof AffiliationForm)[]> = {
    1: ['category', 'registration_number', 'admission_year', 'inss_formation'],
    2: ['nickname', 'password', 'email'],
    3: ['name', 'birth_date', 'cpf', 'rg', 'issuing_agency'],
    4: ['phone', 'alternate_phone', 'zip_code', 'street', 'number', 'complement', 'neighborhood', 'city', 'state'],
    5: ['bio', 'instagram', 'facebook', 'x_profile', 'linkedin', 'how_known'],
    6: ['statute_accepted', 'data_consent_accepted', 'payroll_discount_authorized'],
};

export default function Affiliation() {
    const [step, setStep] = useState(1);
    const [localErrors, setLocalErrors] = useState<FormErrors>({});
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm<AffiliationForm>({
        category: '',
        registration_number: '',
        admission_year: '',
        inss_formation: '',
        nickname: '',
        password: '',
        email: '',
        name: '',
        birth_date: '',
        cpf: '',
        rg: '',
        issuing_agency: '',
        phone: '',
        alternate_phone: '',
        zip_code: '',
        street: '',
        number: '',
        complement: '',
        neighborhood: '',
        city: '',
        state: '',
        bio: '',
        instagram: '',
        facebook: '',
        x_profile: '',
        linkedin: '',
        how_known: '',
        statute_accepted: false,
        data_consent_accepted: false,
        payroll_discount_authorized: false,
    });

    const serverErrors = errors as FormErrors;
    const visibleErrors = { ...serverErrors, ...localErrors };
    const currentStepErrors = fieldsByStep[step]
        .map((field) => visibleErrors[field])
        .filter(Boolean) as string[];

    const passwordChecks = useMemo(() => ({
        length: data.password.length >= 8,
        uppercase: /[A-Z]/.test(data.password),
        number: /\d/.test(data.password),
        special: /[^A-Za-z0-9]/.test(data.password),
    }), [data.password]);

    function updateField<K extends keyof AffiliationForm>(field: K, value: AffiliationForm[K]) {
        setData(field, value as never);
        clearErrors(field);
        setLocalErrors((current) => {
            if (!current[field]) return current;
            const next = { ...current };
            delete next[field];
            return next;
        });
    }

    function fieldError(field: keyof AffiliationForm): string | undefined {
        return visibleErrors[field];
    }

    function validateStep(stepNumber: number): FormErrors {
        const stepErrors: FormErrors = {};
        const trimmed = (field: keyof AffiliationForm) => String(data[field] ?? '').trim();
        const requireText = (field: keyof AffiliationForm, message: string) => {
            if (!trimmed(field)) stepErrors[field] = message;
        };

        if (stepNumber === 1) {
            if (!['active', 'retired'].includes(data.category)) stepErrors.category = 'Escolha se sua categoria e Ativo ou Aposentado.';
            requireText('registration_number', 'Informe o numero da sua matricula.');
            if (trimmed('registration_number') && trimmed('registration_number').length < 3) stepErrors.registration_number = 'A matricula deve ter pelo menos 3 caracteres.';
            requireText('admission_year', 'Informe o ano de admissao no INSS.');
            const year = Number(data.admission_year);
            if (data.admission_year && (!Number.isInteger(year) || year < 1970 || year > new Date().getFullYear())) stepErrors.admission_year = 'Informe um ano de admissao valido.';
            requireText('inss_formation', 'Informe sua formacao no INSS.');
        }

        if (stepNumber === 2) {
            requireText('nickname', 'Informe um apelido para acesso ao portal.');
            if (data.nickname && !/^[a-zA-Z0-9_-]+$/.test(data.nickname)) stepErrors.nickname = 'Use apenas letras, numeros, hifen ou sublinhado no apelido.';
            if (data.nickname && data.nickname.length < 3) stepErrors.nickname = 'O apelido deve ter pelo menos 3 caracteres.';
            requireText('password', 'Crie uma senha para acesso ao portal.');
            if (data.password && Object.values(passwordChecks).some((ok) => !ok)) stepErrors.password = 'A senha precisa ter 8 caracteres, 1 maiuscula, 1 numero e 1 caractere especial.';
            requireText('email', 'Informe seu melhor e-mail pessoal.');
            if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) stepErrors.email = 'Informe um e-mail valido.';
        }

        if (stepNumber === 3) {
            requireText('name', 'Informe seu nome completo.');
            if (trimmed('name') && trimmed('name').split(/\s+/).length < 2) stepErrors.name = 'Informe nome e sobrenome.';
            requireText('birth_date', 'Informe sua data de nascimento.');
            if (data.birth_date) {
                const birthDate = new Date(`${data.birth_date}T00:00:00`);
                const today = new Date();
                const age = today.getFullYear() - birthDate.getFullYear() - (today < new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate()) ? 1 : 0);
                if (Number.isNaN(birthDate.getTime()) || birthDate >= today) stepErrors.birth_date = 'Informe uma data de nascimento valida.';
                else if (age < 16) stepErrors.birth_date = 'A data de nascimento informada e incompativel com a filiacao.';
            }
            requireText('cpf', 'Informe seu CPF.');
            if (data.cpf && !isValidCpf(data.cpf)) stepErrors.cpf = 'Informe um CPF valido.';
            requireText('rg', 'Informe seu RG.');
            if (trimmed('rg') && onlyDigits(data.rg).length < 5) stepErrors.rg = 'Informe um RG valido.';
            requireText('issuing_agency', 'Informe o orgao expedidor.');
        }

        if (stepNumber === 4) {
            requireText('phone', 'Informe seu WhatsApp.');
            if (data.phone && !isValidPhone(data.phone, true)) stepErrors.phone = 'Informe um WhatsApp valido com DDD.';
            if (data.alternate_phone && !isValidPhone(data.alternate_phone, false)) stepErrors.alternate_phone = 'Informe um contato alternativo valido com DDD.';
            requireText('zip_code', 'Informe seu CEP.');
            if (data.zip_code && onlyDigits(data.zip_code).length !== 8) stepErrors.zip_code = 'Informe um CEP valido com 8 digitos.';
            requireText('street', 'Informe sua rua.');
            requireText('number', 'Informe o numero ou s/n.');
            requireText('neighborhood', 'Informe seu bairro.');
            requireText('city', 'Informe sua cidade.');
            if (trimmed('city') && trimmed('city').length < 2) stepErrors.city = 'Informe uma cidade valida.';
            if (!states.includes(data.state)) stepErrors.state = 'Selecione uma UF valida.';
        }

        if (stepNumber === 5) {
            requireText('bio', 'Conte um pouco sobre voce.');
            if (trimmed('bio') && trimmed('bio').length < 20) stepErrors.bio = 'Escreva pelo menos 20 caracteres sobre voce.';
            if (data.instagram && !/^@?[A-Za-z0-9._]{2,30}$/.test(data.instagram)) stepErrors.instagram = 'Informe um Instagram valido, por exemplo @seuinstagram.';
            if (data.facebook && !/^(https?:\/\/)?(www\.)?facebook\.com\/[A-Za-z0-9.\-_]+\/?$/.test(data.facebook)) stepErrors.facebook = 'Informe um Facebook valido, por exemplo facebook.com/seunome.';
            if (data.x_profile && !/^@?[A-Za-z0-9_]{2,15}$/.test(data.x_profile)) stepErrors.x_profile = 'Informe um X valido, por exemplo @seux.';
            if (data.linkedin && !/^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[A-Za-z0-9\-_]+\/?$/.test(data.linkedin)) stepErrors.linkedin = 'Informe um LinkedIn valido, por exemplo linkedin.com/in/seunome.';
            if (!howKnownOptions.includes(data.how_known)) stepErrors.how_known = 'Selecione como conheceu a ANASEG.';
        }

        if (stepNumber === 6) {
            if (!data.statute_accepted) stepErrors.statute_accepted = 'E necessario aceitar os termos do Estatuto da ANASEG.';
            if (!data.data_consent_accepted) stepErrors.data_consent_accepted = 'E necessario aceitar o consentimento para tratamento de dados.';
            if (!data.payroll_discount_authorized) stepErrors.payroll_discount_authorized = 'E necessario autorizar o desconto em folha para concluir a filiacao.';
        }

        return stepErrors;
    }

    function validateAll(): { errors: FormErrors; firstInvalidStep: number | null } {
        let allErrors: FormErrors = {};
        let firstInvalidStep: number | null = null;

        for (let stepNumber = 1; stepNumber <= steps.length; stepNumber += 1) {
            const stepErrors = validateStep(stepNumber);
            if (Object.keys(stepErrors).length && firstInvalidStep === null) firstInvalidStep = stepNumber;
            allErrors = { ...allErrors, ...stepErrors };
        }

        return { errors: allErrors, firstInvalidStep };
    }

    function applyValidation(stepErrors: FormErrors): boolean {
        setLocalErrors(stepErrors);
        if (!Object.keys(stepErrors).length) return true;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return false;
    }

    function nextStep() {
        if (step >= steps.length) return;
        if (!applyValidation(validateStep(step))) return;
        setStep((current) => current + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function previousStep() {
        if (step > 1) {
            setLocalErrors({});
            setStep((current) => current - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        const validation = validateAll();

        if (validation.firstInvalidStep) {
            setStep(validation.firstInvalidStep);
            applyValidation(validation.errors);
            return;
        }

        post(route('affiliation.store'), {
            preserveScroll: true,
            onError: (serverValidationErrors) => {
                const receivedErrors = serverValidationErrors as FormErrors;
                const firstServerErrorStep = findStepForError(receivedErrors);
                if (firstServerErrorStep) setStep(firstServerErrorStep);
                setLocalErrors(receivedErrors);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            },
            onSuccess: () => {
                reset();
                setLocalErrors({});
                setStep(1);
            },
        });
    }

    return (
        <PublicLayout>
            <Head title="Filie-se" />
            <section className="bg-blue-50">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Filiacao</p>
                    <h1 className="mt-2 text-4xl font-black text-slate-950">Faca parte da ANASEG</h1>
                    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">Preencha as etapas para criar seu usuario e enviar sua solicitacao de filiacao para analise administrativa.</p>
                </div>
            </section>

            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="mb-6 overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
                    <div className="grid gap-px bg-slate-200 sm:grid-cols-3 lg:grid-cols-6">
                        {steps.map((label, index) => {
                            const number = index + 1;
                            const active = number === step;
                            const done = number < step && !fieldsByStep[number].some((field) => visibleErrors[field]);

                            return (
                                <button
                                    key={label}
                                    type="button"
                                    onClick={() => number <= step && setStep(number)}
                                    className={`min-h-20 bg-white px-3 py-3 text-left text-sm transition ${active ? 'text-anaseg-blue' : done ? 'text-emerald-700' : 'text-slate-500'}`}
                                    disabled={number > step}
                                >
                                    <span className={`mb-2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-black ${active ? 'bg-anaseg-blue text-white' : done ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                                        {done ? <CheckCircle2 className="h-4 w-4" /> : number}
                                    </span>
                                    <span className="font-black">{label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <form onSubmit={submit} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                    {currentStepErrors.length > 0 && (
                        <div className="mb-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900" role="alert">
                            <div className="flex items-start gap-3">
                                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
                                <div>
                                    <p className="font-black">Corrija os campos abaixo para continuar.</p>
                                    <ul className="mt-2 list-disc space-y-1 pl-5">
                                        {currentStepErrors.map((message) => <li key={message}>{message}</li>)}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 1 && (
                        <Step title="Dados Iniciais" description="Informe sua situacao funcional e os dados de vinculo com o INSS.">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <RadioGroup label="Qual a Sua Categoria?" error={fieldError('category')}>
                                    <Radio checked={data.category === 'active'} onChange={() => updateField('category', 'active')} label="Ativo" />
                                    <Radio checked={data.category === 'retired'} onChange={() => updateField('category', 'retired')} label="Aposentado" />
                                </RadioGroup>
                                <Field label="Qual o Numero da Sua Matricula?" error={fieldError('registration_number')}>
                                    <input value={data.registration_number} onChange={(e) => updateField('registration_number', e.target.value)} className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="Ano de Admissao no INSS" error={fieldError('admission_year')}>
                                    <input type="number" min="1970" max={new Date().getFullYear()} value={data.admission_year} onChange={(e) => updateField('admission_year', e.target.value)} className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="Qual a Sua Formacao no INSS?" error={fieldError('inss_formation')}>
                                    <input value={data.inss_formation} onChange={(e) => updateField('inss_formation', e.target.value)} className="w-full rounded-md border-slate-300" />
                                </Field>
                            </div>
                        </Step>
                    )}

                    {step === 2 && (
                        <Step title="Crie Seu Usuario" description="Esses dados serao usados para acessar o portal depois do envio.">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <Field label="Apelido" hint="Este sera o seu nome de acesso ao portal" error={fieldError('nickname')}>
                                    <input value={data.nickname} onChange={(e) => updateField('nickname', e.target.value.toLowerCase())} className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="E-mail Pessoal" hint="Informe seu melhor e-mail" error={fieldError('email')}>
                                    <input type="email" value={data.email} onChange={(e) => updateField('email', e.target.value)} className="w-full rounded-md border-slate-300" />
                                </Field>
                                <div className="sm:col-span-2">
                                    <Field label="Senha" hint="Crie para acesso ao portal. Exemplo: Casinh@24;" error={fieldError('password')}>
                                        <input type="password" value={data.password} onChange={(e) => updateField('password', e.target.value)} className="w-full rounded-md border-slate-300" autoComplete="new-password" />
                                    </Field>
                                    <div className="mt-3 grid gap-2 rounded-md bg-slate-50 p-4 text-sm text-slate-700 sm:grid-cols-2">
                                        <PasswordRule ok={passwordChecks.length}>Pelo menos 8 caracteres</PasswordRule>
                                        <PasswordRule ok={passwordChecks.uppercase}>1 letra maiuscula</PasswordRule>
                                        <PasswordRule ok={passwordChecks.number}>1 numero</PasswordRule>
                                        <PasswordRule ok={passwordChecks.special}>1 caractere especial</PasswordRule>
                                    </div>
                                </div>
                            </div>
                        </Step>
                    )}

                    {step === 3 && (
                        <Step title="Dados Pessoais" description="Informe seus dados de identificacao.">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <Field label="Nome Completo" error={fieldError('name')}>
                                    <input value={data.name} onChange={(e) => updateField('name', e.target.value)} className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="Data de Nascimento" error={fieldError('birth_date')}>
                                    <input type="date" value={data.birth_date} onChange={(e) => updateField('birth_date', e.target.value)} className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="CPF" error={fieldError('cpf')}>
                                    <input value={data.cpf} onChange={(e) => updateField('cpf', e.target.value)} placeholder="151.328.374-09" className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="RG" error={fieldError('rg')}>
                                    <input value={data.rg} onChange={(e) => updateField('rg', e.target.value)} className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="Orgao Expedidor" error={fieldError('issuing_agency')}>
                                    <input value={data.issuing_agency} onChange={(e) => updateField('issuing_agency', e.target.value)} className="w-full rounded-md border-slate-300" />
                                </Field>
                            </div>
                        </Step>
                    )}

                    {step === 4 && (
                        <Step title="Dados de Contato" description="Informe telefones e endereco para comunicacao institucional.">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <Field label="WhatsApp" error={fieldError('phone')}>
                                    <input value={data.phone} onChange={(e) => updateField('phone', e.target.value)} placeholder="(DDD) 55555-4444" className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="Outro Contato" error={fieldError('alternate_phone')}>
                                    <input value={data.alternate_phone} onChange={(e) => updateField('alternate_phone', e.target.value)} placeholder="(DDD) 4444-4444" className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="CEP" error={fieldError('zip_code')}>
                                    <input value={data.zip_code} onChange={(e) => updateField('zip_code', e.target.value)} placeholder="00000-000" className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="Rua" error={fieldError('street')}>
                                    <input value={data.street} onChange={(e) => updateField('street', e.target.value)} className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="Numero" error={fieldError('number')}>
                                    <input value={data.number} onChange={(e) => updateField('number', e.target.value)} placeholder="s/n" className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="Complemento" hint="Apartamento / Distrito / Edificio / Outros" error={fieldError('complement')}>
                                    <input value={data.complement} onChange={(e) => updateField('complement', e.target.value)} className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="Bairro" error={fieldError('neighborhood')}>
                                    <input value={data.neighborhood} onChange={(e) => updateField('neighborhood', e.target.value)} placeholder="Seu Bairro" className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="Cidade" error={fieldError('city')}>
                                    <input value={data.city} onChange={(e) => updateField('city', e.target.value)} placeholder="Sua cidade" className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="UF" error={fieldError('state')}>
                                    <select value={data.state} onChange={(e) => updateField('state', e.target.value)} className="w-full rounded-md border-slate-300">
                                        <option value="">Seu estado</option>
                                        {states.map((state) => <option key={state} value={state}>{state}</option>)}
                                    </select>
                                </Field>
                            </div>
                        </Step>
                    )}

                    {step === 5 && (
                        <Step title="Sobre Voce" description="Conte um pouco sobre sua historia e indique suas redes sociais.">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <Field label="Quem e Voce?" hint="Fale sobre voce, sua formacao, de onde voce e, qual seu hobbie? etc." error={fieldError('bio')}>
                                        <textarea value={data.bio} onChange={(e) => updateField('bio', e.target.value)} className="min-h-36 w-full rounded-md border-slate-300" />
                                    </Field>
                                </div>
                                <Field label="Instagram" error={fieldError('instagram')}>
                                    <input value={data.instagram} onChange={(e) => updateField('instagram', e.target.value)} placeholder="@seuinstagram" className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="Facebook" error={fieldError('facebook')}>
                                    <input value={data.facebook} onChange={(e) => updateField('facebook', e.target.value)} placeholder="facebook.com/seunome" className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="X (antigo twitter)" error={fieldError('x_profile')}>
                                    <input value={data.x_profile} onChange={(e) => updateField('x_profile', e.target.value)} placeholder="@seux" className="w-full rounded-md border-slate-300" />
                                </Field>
                                <Field label="LinkedIn" error={fieldError('linkedin')}>
                                    <input value={data.linkedin} onChange={(e) => updateField('linkedin', e.target.value)} placeholder="linkedin.com/in/seunome" className="w-full rounded-md border-slate-300" />
                                </Field>
                                <div className="sm:col-span-2">
                                    <Field label="Como Conheceu a ANASEG" error={fieldError('how_known')}>
                                        <select value={data.how_known} onChange={(e) => updateField('how_known', e.target.value)} className="w-full rounded-md border-slate-300">
                                            <option value="">Selecione uma opcao</option>
                                            {howKnownOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                                        </select>
                                    </Field>
                                </div>
                            </div>
                        </Step>
                    )}

                    {step === 6 && (
                        <Step title="Termos" description="Leia e confirme os termos necessarios para concluir sua solicitacao.">
                            <div className="space-y-4">
                                <Consent checked={data.statute_accepted} onChange={(checked) => updateField('statute_accepted', checked)} error={fieldError('statute_accepted')} title="Estatuto ANASEG">Aceito os Termos do Estatuto da ANASEG.</Consent>
                                <Consent checked={data.data_consent_accepted} onChange={(checked) => updateField('data_consent_accepted', checked)} error={fieldError('data_consent_accepted')} title="Consentimento de Dados">Aceito o Termo de Consentimento para Tratamento de Dados.</Consent>
                                <Consent checked={data.payroll_discount_authorized} onChange={(checked) => updateField('payroll_discount_authorized', checked)} error={fieldError('payroll_discount_authorized')} title="Desconto em Folha">Autorizo o desconto em minha folha de pagamento no valor de R$ 60,00 (sessenta reais) correspondente a taxa de manutencao da ANASEG, conforme deliberacao da Assembleia Geral. Se necessario, proporemos alternativas de desconto, atraves de contato via WhatsApp.</Consent>
                            </div>
                        </Step>
                    )}

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
                        <Button type="button" variant="outline" disabled={step === 1 || processing} onClick={previousStep} icon={<ChevronLeft className="h-4 w-4" />}>Voltar</Button>
                        {step < steps.length ? (
                            <Button type="button" disabled={processing} onClick={nextStep} icon={<ChevronRight className="h-4 w-4" />}>Proxima etapa</Button>
                        ) : (
                            <Button type="submit" disabled={processing} icon={<Send className="h-4 w-4" />}>{processing ? 'Enviando...' : 'Enviar solicitacao'}</Button>
                        )}
                    </div>
                </form>
            </section>
        </PublicLayout>
    );
}

function Step({ title, description, children }: { title: string; description: string; children: ReactNode }) {
    return (
        <section>
            <div className="mb-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-anaseg-blue">Etapa</p>
                <h2 className="mt-1 text-2xl font-black text-slate-950">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
            {children}
        </section>
    );
}

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: ReactNode }) {
    return (
        <label className="block">
            <span className="text-sm font-bold text-slate-800">{label}</span>
            {hint && <span className="mt-0.5 block text-xs text-slate-500">{hint}</span>}
            <div className="mt-1">{children}</div>
            {error && <p className="mt-1 text-sm font-semibold text-red-600">{error}</p>}
        </label>
    );
}

function RadioGroup({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
    return (
        <fieldset>
            <legend className="text-sm font-bold text-slate-800">{label}</legend>
            <div className="mt-2 grid gap-2">{children}</div>
            {error && <p className="mt-1 text-sm font-semibold text-red-600">{error}</p>}
        </fieldset>
    );
}

function Radio({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
    return (
        <label className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-md border px-3 py-2 text-sm font-semibold ${checked ? 'border-anaseg-blue bg-blue-50 text-anaseg-blue' : 'border-slate-200 text-slate-700'}`}>
            <input type="radio" checked={checked} onChange={onChange} className="border-slate-300 text-anaseg-blue focus:ring-anaseg-blue" />
            {label}
        </label>
    );
}

function PasswordRule({ ok, children }: { ok: boolean; children: ReactNode }) {
    return <span className={`inline-flex items-center gap-2 font-semibold ${ok ? 'text-emerald-700' : 'text-slate-500'}`}><CheckCircle2 className="h-4 w-4" />{children}</span>;
}

function Consent({ title, checked, onChange, error, children }: { title: string; checked: boolean; onChange: (checked: boolean) => void; error?: string; children: ReactNode }) {
    return (
        <label className={`flex gap-3 rounded-md border p-4 ${checked ? 'border-anaseg-blue bg-blue-50' : 'border-slate-200 bg-white'}`}>
            <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="mt-1 rounded border-slate-300 text-anaseg-blue focus:ring-anaseg-blue" />
            <span>
                <span className="block font-black text-slate-950">{title}</span>
                <span className="mt-1 block text-sm leading-6 text-slate-700">{children}</span>
                {error && <span className="mt-1 block text-sm font-semibold text-red-600">{error}</span>}
            </span>
        </label>
    );
}

function findStepForError(errors: FormErrors): number | null {
    const fields = Object.keys(errors) as (keyof AffiliationForm)[];
    const stepEntry = Object.entries(fieldsByStep).find(([, stepFields]) => fields.some((field) => stepFields.includes(field)));

    return stepEntry ? Number(stepEntry[0]) : null;
}

function onlyDigits(value: string): string {
    return value.replace(/\D/g, '');
}

function isValidPhone(value: string, mobilePreferred: boolean): boolean {
    const digits = onlyDigits(value);

    if (mobilePreferred) {
        return digits.length === 11 && digits[2] === '9';
    }

    return digits.length === 10 || (digits.length === 11 && digits[2] === '9');
}

function isValidCpf(value: string): boolean {
    const cpf = onlyDigits(value);

    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

    let sum = 0;
    for (let index = 0; index < 9; index += 1) sum += Number(cpf[index]) * (10 - index);
    let firstDigit = (sum * 10) % 11;
    if (firstDigit === 10) firstDigit = 0;
    if (firstDigit !== Number(cpf[9])) return false;

    sum = 0;
    for (let index = 0; index < 10; index += 1) sum += Number(cpf[index]) * (11 - index);
    let secondDigit = (sum * 10) % 11;
    if (secondDigit === 10) secondDigit = 0;

    return secondDigit === Number(cpf[10]);
}
