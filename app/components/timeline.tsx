export interface TimelineEntryProps {
  readonly title: string;
  readonly date: string;
  readonly children: React.ReactNode;
  readonly current?: boolean;
  readonly icon: React.ReactNode;
}

export function TimelineEntry({ title, date, children, current, icon }: TimelineEntryProps) {
  return (
    <li className="group/entry grid grid-cols-[auto_1fr] gap-x-3 min-[360px]:gap-x-5 lg:grid-cols-[16rem_auto_1fr] lg:gap-x-8">
      <span className="col-start-2 row-start-1 flex min-h-8.5 items-center text-sm font-semibold text-gray-700 tabular-nums max-[360px]:tracking-tight lg:col-start-1 lg:justify-end lg:self-start lg:text-right">
        {date}
      </span>
      <div
        aria-hidden="true"
        className="relative col-start-1 row-span-2 row-start-1 lg:col-start-2 lg:row-span-1 lg:row-start-1"
      >
        <span className="absolute inset-y-0 left-1/2 w-px bg-gray-200 group-last/entry:hidden" />
        <span
          className={`relative flex size-8.5 items-center justify-center rounded-full text-[15px] ring-6 ring-white ${current ? "bg-sky-700 text-white" : "border border-gray-200 bg-white text-gray-700"}`}
        >
          {icon}
        </span>
      </div>
      <div className="col-start-2 min-w-0 pb-12 group-last/entry:pb-0 lg:col-start-3 lg:row-start-1">
        <h3 className="text-xl leading-snug font-semibold tracking-[-0.02em] text-black md:text-[1.375rem]">{title}</h3>
        <div className="mt-3 max-w-2xl">{children}</div>
      </div>
    </li>
  );
}

export default function Timeline({ children }: Readonly<{ children: React.ReactNode }>) {
  return <ol className="mt-10">{children}</ol>;
}
