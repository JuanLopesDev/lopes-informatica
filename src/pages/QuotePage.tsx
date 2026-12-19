import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check, MessageCircle, Minus, Plus } from 'lucide-react'
import { NEIGHBORHOODS_BY_CITY } from '../data/neighborhoods'
import { services, WHATSAPP } from '../data/servicesData'
import { useQuote } from '../context/QuoteContext'
import { brl } from '../utils/format'
import { AnimatedContent, SplitText } from '../components/motion'

const field =
  'mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 dark:border-white/20 dark:bg-ink'
const label = 'block text-sm font-semibold'
const UNKNOWN_LABEL = 'Não sei qual é o problema / Preciso de diagnóstico técnico'
const REVIEW_NOTICE = 'Valor será dado apenas após revisão do equipamento'
const MAX_FIELD_LENGTH = 100
const EQUIPMENT_OPTIONS = ['PC Desktop', 'Notebook', 'Impressora']
const CITY_OPTIONS = [...NEIGHBORHOODS_BY_CITY.keys()]
const neighborhoodCollator = new Intl.Collator('pt-BR', { sensitivity: 'base' })
// A categoria Cf inclui os controles bidirecionais.
const INVALID_TEXT = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u

function validateText(value: string, fieldName: string) {
  if (INVALID_TEXT.test(value)) {
    return `O campo ${fieldName} não pode conter caracteres de controle ou quebras de linha.`
  }
  if (!value.trim()) return `Preencha o campo ${fieldName}.`
  if (value.length > MAX_FIELD_LENGTH) {
    return `O campo ${fieldName} deve ter até ${MAX_FIELD_LENGTH} caracteres.`
  }
  return ''
}

function MessagePreview({ message }: { message: string }) {
  const textarea = useRef<HTMLTextAreaElement>(null)
  const [copyStatus, setCopyStatus] = useState('')

  const copyMessage = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message)
        setCopyStatus('Mensagem copiada. Cole no WhatsApp para enviar.')
        return
      }
    } catch {
      // O navegador pode negar a cópia automática mesmo com a API disponível.
    }

    textarea.current?.focus()
    textarea.current?.select()
    setCopyStatus(
      'A cópia automática está indisponível. Copie o texto selecionado manualmente e cole no WhatsApp.',
    )
  }

  return (
    <div className="border-t border-slate-300 pt-5 dark:border-white/15">
      <label htmlFor="quote-message" className={label}>
        Prévia da mensagem
      </label>
      <textarea
        id="quote-message"
        ref={textarea}
        className={field}
        rows={7}
        value={message}
        readOnly
      />
      <div className="mt-3 flex flex-wrap gap-3">
        <a
          href={`https://wa.me/${WHATSAPP}?${new URLSearchParams({ text: message })}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-bold text-white"
        >
          <MessageCircle size={16} aria-hidden="true" />
          Enviar pelo WhatsApp
        </a>
        <button
          type="button"
          onClick={copyMessage}
          className="rounded-full border border-slate-300 px-4 py-2.5 text-sm font-semibold dark:border-white/25"
        >
          Copiar mensagem
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-black/70 dark:text-white/70">
        {copyStatus}
      </p>
    </div>
  )
}

function Check_({ id, checked, onChange, children }: {
  id: string
  checked: boolean
  onChange: () => void
  children: React.ReactNode
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 hover:bg-brand/5"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 border-slate-400 text-white transition-colors peer-checked:border-brand peer-checked:bg-brand peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand dark:border-white/40 [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100">
        <Check size={14} strokeWidth={3} />
      </span>
      {children}
    </label>
  )
}

export default function QuotePage() {
  const { selected, unknownProblem, toggleService, setUnknownProblem, goHome } =
    useQuote()
  const [f, setF] = useState({
    nome: '',
    equip: EQUIPMENT_OPTIONS[0],
    cidade: CITY_OPTIONS[0],
    bairro: '',
    rua: '',
    numero: '',
  })
  const [open, setOpen] = useState(selected.length === 0)
  const [error, setError] = useState('')
  const [preview, setPreview] = useState('')

  const neighborhoods = NEIGHBORHOODS_BY_CITY.get(f.cidade)
  const items = services.filter(s => selected.includes(s.id))
  const total = items.reduce((sum, s) => sum + s.price, 0)
  const valueText = unknownProblem ? REVIEW_NOTICE : brl(total)

  const clearPreview = () => {
    setPreview('')
    setError('')
  }

  const set =
    (k: keyof typeof f) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value = e.target.value
      setF(prev =>
        k === 'cidade'
          ? { ...prev, cidade: value, bairro: '' }
          : { ...prev, [k]: value },
      )
      clearPreview()
    }

  const summary = unknownProblem
    ? 'Diagnóstico técnico'
    : items.length === 0
      ? 'Selecione os serviços'
      : items.length === 1
        ? items[0].title
        : `${items.length} serviços selecionados`

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const typedNeighborhood = f.bairro.trim()
    const neighborhood = neighborhoods?.find(
      name => neighborhoodCollator.compare(name, typedNeighborhood) === 0,
    )
    const validationError =
      validateText(f.nome, 'Seu nome') ||
      (!neighborhoods && 'Selecione uma cidade válida.') ||
      validateText(f.bairro, 'Bairro') ||
      (!neighborhood && 'Digite um bairro da cidade escolhida.') ||
      validateText(f.rua, 'Rua') ||
      validateText(f.numero, 'Número') ||
      (!EQUIPMENT_OPTIONS.includes(f.equip) &&
        'Selecione um tipo de equipamento válido.')
    if (validationError) {
      setPreview('')
      setError(validationError)
      return
    }
    if (!unknownProblem && items.length === 0) {
      setPreview('')
      setError('Escolha pelo menos um serviço ou marque a opção de diagnóstico.')
      setOpen(true)
      return
    }
    setError('')
    const msg = [
      'Olá, vim pelo site da Lopes Informática.',
      `Nome: ${f.nome.trim()}`,
      `Equipamento: ${f.equip}`,
      `Cidade: ${f.cidade}`,
      `Bairro: ${neighborhood}`,
      `Rua: ${f.rua.trim()}`,
      `Número: ${f.numero.trim()}`,
      unknownProblem
        ? 'Serviço: não sei qual é o problema, preciso de diagnóstico técnico'
        : `Serviços: ${items.map(s => s.title).join('; ')}`,
      unknownProblem
        ? REVIEW_NOTICE
        : `Estimativa de mão de obra: a partir de ${valueText}.\nO valor final será confirmado após a avaliação técnica, antes de qualquer reparo.`,
    ].join('\n')
    setPreview(msg)
  }

  return (
    <section
      aria-labelledby="quote-title"
      className="mx-auto max-w-xl px-5 pb-24 pt-32 md:px-0"
    >
      <button
        type="button"
        onClick={() => goHome('inicio')}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2.5 text-sm font-semibold transition-colors hover:border-brand hover:bg-brand/5 dark:border-white/25 dark:hover:border-blue-400 dark:hover:bg-white/5"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Sair do orçamento
      </button>
      <h1 id="quote-title" className="text-4xl font-black md:text-5xl">
        <SplitText text="Orçamento" trigger="load" />
      </h1>
      <AnimatedContent trigger="mount" delay={0.1}>
        <p className="mt-3 text-black/70 dark:text-white/70">
          Preencha os dados e revise a mensagem antes de abrir o WhatsApp.
        </p>
      </AnimatedContent>

      <AnimatedContent trigger="mount" delay={0.15}>
        <form
          onSubmit={submit}
          noValidate
          className="mt-8 flex flex-col gap-5 rounded-3xl border border-slate-300 bg-slate-50 p-5 sm:p-8 dark:border-white/15 dark:bg-[#141419]"
        >
          <label className={label}>
            Seu nome
            <input
              className={field}
              name="nome"
              autoComplete="name"
              placeholder="Ex: Ana Souza"
              maxLength={MAX_FIELD_LENGTH}
              required
              value={f.nome}
              onChange={set('nome')}
            />
          </label>

          <label className={label}>
            Tipo de equipamento
            <select
              className={field}
              name="equipamento"
              value={f.equip}
              onChange={set('equip')}
            >
              {EQUIPMENT_OPTIONS.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </label>

          <label className={label}>
            Cidade
            <select
              className={field}
              name="cidade"
              value={f.cidade}
              onChange={set('cidade')}
            >
              {CITY_OPTIONS.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </label>

          <label className={label}>
            Bairro
            <input
              className={field}
              name="bairro"
              autoComplete="address-level3"
              list="quote-neighborhoods"
              placeholder="Digite seu bairro"
              maxLength={MAX_FIELD_LENGTH}
              required
              value={f.bairro}
              onChange={set('bairro')}
            />
          </label>
          <datalist id="quote-neighborhoods">
            {neighborhoods?.map(neighborhood => (
              <option key={neighborhood} value={neighborhood} />
            ))}
          </datalist>

          <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_7rem]">
            <label className={label}>
              Rua
              <input
                className={field}
                name="rua"
                autoComplete="address-line1"
                placeholder="Ex: Rua das Flores"
                maxLength={MAX_FIELD_LENGTH}
                required
                value={f.rua}
                onChange={set('rua')}
              />
            </label>
            <label className={label}>
              Número
              <input
                className={field}
                name="numero"
                placeholder="Ex: 123"
                maxLength={MAX_FIELD_LENGTH}
                required
                value={f.numero}
                onChange={set('numero')}
              />
            </label>
          </div>

          <div>
            <span id="svc-label" className={label}>
              Tipo de serviço
            </span>
            <button
              type="button"
              onClick={() => setOpen(o => !o)}
              aria-expanded={open}
              aria-controls="svc-panel"
              aria-labelledby="svc-label svc-summary"
              className={`mt-1.5 flex w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-left dark:bg-ink ${
                open ? 'border-brand' : 'border-slate-300 dark:border-white/20'
              }`}
            >
              <span
                id="svc-summary"
                className={
                  items.length || unknownProblem
                    ? ''
                    : 'text-black/50 dark:text-white/50'
                }
              >
                {summary}
              </span>
              {open ? (
                <Minus size={18} className="shrink-0 text-brand" />
              ) : (
                <Plus size={18} className="shrink-0" />
              )}
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id="svc-panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <fieldset className="mt-2 rounded-xl border border-slate-300 bg-white p-1.5 dark:border-white/20 dark:bg-ink">
                    <legend className="sr-only">Serviços disponíveis</legend>
                    {services.map(s => (
                      <Check_
                        key={s.id}
                        id={`svc-${s.id}`}
                        checked={selected.includes(s.id)}
                        onChange={() => {
                          toggleService(s.id)
                          clearPreview()
                        }}
                      >
                        <span className="flex-1 text-sm sm:text-base">
                          {s.title}
                        </span>
                        <span className="shrink-0 text-sm font-semibold text-brand">
                          {brl(s.price)}
                        </span>
                      </Check_>
                    ))}
                    <div className="mt-1.5 border-t border-slate-200 pt-1.5 dark:border-white/10">
                      <Check_
                        id="svc-unknown"
                        checked={unknownProblem}
                        onChange={() => {
                          setUnknownProblem(!unknownProblem)
                          clearPreview()
                        }}
                      >
                        <span className="flex-1 text-sm font-semibold sm:text-base">
                          {UNKNOWN_LABEL}
                        </span>
                      </Check_>
                    </div>
                  </fieldset>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            aria-live="polite"
            className="rounded-2xl bg-ink p-5 text-ice dark:bg-graphite"
          >
            <p className="text-sm text-white/60">Valor total</p>
            {unknownProblem ? (
              <p className="mt-1 text-lg font-bold">{REVIEW_NOTICE}</p>
            ) : items.length ? (
              <p className="mt-1 font-display text-4xl font-black text-brand">
                {valueText}
              </p>
            ) : (
              <p className="mt-1 text-sm text-white/50">
                Selecione um serviço para ver a estimativa.
              </p>
            )}
          </div>

          <p className="text-sm text-black/60 dark:text-white/60">
            Os valores exibidos são estimativas base de mão de obra e ficam
            sujeitos à confirmação após a avaliação técnica. A avaliação é
            transparente e sem compromisso, no Retiro ou por atendimento
            agendado, e não há custos ocultos: você aprova o valor final antes
            de qualquer reparo.
          </p>

          {error && (
            <p role="alert" className="text-sm font-medium text-red-500">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 font-bold text-white"
          >
            Gerar prévia da mensagem
          </button>
          {preview && <MessagePreview message={preview} />}
        </form>
      </AnimatedContent>
    </section>
  )
}
