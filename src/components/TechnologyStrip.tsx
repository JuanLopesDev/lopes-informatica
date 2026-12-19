import { CircuitBoard, Cpu, HardDrive, MemoryStick } from 'lucide-react'

const technologies = [
  {
    label: 'Windows',
    icon: (
      <img src={`${import.meta.env.BASE_URL}assets/technologies/windows.svg`} alt="" width={28} height={28} />
    ),
  },
  {
    label: 'Linux',
    icon: (
      <img
        src={`${import.meta.env.BASE_URL}assets/technologies/linux.svg`}
        alt=""
        width={28}
        height={28}
        className="dark:invert"
      />
    ),
  },
  { label: 'SSD', icon: <HardDrive size={28} /> },
  { label: 'Memória RAM', icon: <MemoryStick size={28} /> },
  { label: 'Processadores', icon: <Cpu size={28} /> },
  { label: 'Placas de vídeo', icon: <CircuitBoard size={28} /> },
]

export default function TechnologyStrip() {
  return (
    <section
      aria-labelledby="technologies-title"
      className="mx-auto max-w-4xl px-5 pt-10 md:px-10"
    >
      <div className="mx-auto flex max-w-md items-center gap-4">
        <span aria-hidden="true" className="h-px flex-1 bg-black/10 dark:bg-white/15" />
        <h2 id="technologies-title" className="text-center text-sm font-semibold">
          Tecnologias com que trabalhamos
        </h2>
        <span aria-hidden="true" className="h-px flex-1 bg-black/10 dark:bg-white/15" />
      </div>
      <div className="loop mt-6 overflow-hidden">
        <div className="loop-track flex w-max min-w-[200%] motion-reduce:block motion-reduce:w-auto motion-reduce:min-w-0">
          {[false, true].map(duplicate => (
            <ul
              key={Number(duplicate)}
              aria-hidden={duplicate || undefined}
              className={`flex flex-1 ${
                duplicate
                  ? 'motion-reduce:hidden'
                  : 'motion-reduce:grid motion-reduce:grid-cols-3 motion-reduce:gap-y-5 sm:motion-reduce:grid-cols-6'
              }`}
            >
              {technologies.map(({ label, icon }) => (
                <li
                  key={label}
                  className="flex min-w-[7rem] flex-1 flex-col items-center gap-2 px-2 text-center text-xs font-medium text-black/70 motion-reduce:min-w-0 dark:text-white/75 sm:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-8 place-items-center text-brand dark:text-blue-300"
                  >
                    {icon}
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
