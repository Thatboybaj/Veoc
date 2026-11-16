import Image from "next/image";
import {
  ArrowClockwiseIcon,
  ArrowCircleDownIcon,
  BellIcon,
  CaretDownIcon,
  CaretLeftIcon,
  CaretRightIcon,
  CopyIcon,
  DownloadSimpleIcon,
  ExportIcon,
  FadersHorizontalIcon,
  GearSixIcon,
  LockSimpleIcon,
  MagnifyingGlassIcon,
  MicrophoneSlashIcon,
  MoonIcon,
  PhoneIcon,
  PlusIcon,
  QuestionIcon,
  ShieldIcon,
  SidebarSimpleIcon,
  SquaresFourIcon,
  SunIcon,
  VideoCameraIcon,
} from "@phosphor-icons/react/dist/ssr";
import { command } from "@/data/digital-brain";
import { MockVideo } from "./MockVideo";

const m = command.mock;
const chip = "flex items-center justify-center rounded-[9px] bg-paper/20";
const callButton = "flex size-[29px] items-center justify-center rounded-full";

/**
 * Static browser-window illustration of the product. It is one image to
 * assistive tech (`role="img"`); nothing inside is interactive.
 */
export function DashboardMock({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label={m.alt}
      className={`relative h-[385px] overflow-hidden bg-paper/20 p-5 text-paper shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] select-none ${className}`}
    >
      {/* Browser chrome */}
      <div className="flex h-7 items-center justify-between">
        <div className="flex items-center gap-[30px]">
          <span className="flex gap-2">
            <i className="size-3 rounded-full bg-[#ff5f57]" />
            <i className="size-3 rounded-full bg-[#febc2e]" />
            <i className="size-3 rounded-full bg-[#28c840]" />
          </span>
          <span className="flex items-center gap-[23px]">
            <SidebarSimpleIcon size={20} />
            <CaretLeftIcon size={16} />
            <CaretRightIcon size={16} />
          </span>
        </div>
        <div className="flex items-center gap-5">
          <ShieldIcon size={17} weight="fill" />
          <span className="relative flex h-7 w-[350px] items-center justify-center gap-2 rounded-[8px] bg-paper/6 text-[0.8125rem] text-paper/40 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]">
            <LockSimpleIcon size={12} weight="fill" />
            {m.url}
            <ArrowClockwiseIcon size={13} className="absolute right-2.5 text-paper" />
          </span>
        </div>
        <div className="flex items-center gap-5">
          <ArrowCircleDownIcon size={19} />
          <ExportIcon size={19} />
          <PlusIcon size={16} />
          <CopyIcon size={19} />
        </div>
      </div>

      <div className="mt-[9px] flex items-start gap-5">
        {/* Sidebar */}
        <div className="flex w-[300px] shrink-0 flex-col gap-6 px-2.5 pt-3.5 pb-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="relative size-[34px]">
                <Image src={m.user.avatar} alt="" width={34} height={34} className="size-full rounded-sm object-cover" />
                <i className="absolute -right-[3px] -bottom-[3px] size-[9px] rounded-full bg-[#5fd068] ring-2 ring-paper" />
              </span>
              <span className="flex flex-col text-[0.8125rem] leading-6">
                <span className="font-light">{m.user.name}</span>
                <span className="font-mono font-light text-paper/50">{m.user.role}</span>
              </span>
            </div>
            <span className="flex size-[30px] items-center justify-center rounded-full bg-paper/10">
              <GearSixIcon size={16} />
            </span>
          </div>
          <div className="relative h-[190px] overflow-hidden rounded-lg bg-paper/40 p-5">
            <div className="flex items-center justify-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-full bg-paper text-ink">
                <QuestionIcon size={20} weight="fill" />
              </span>
              <span className="flex flex-col text-[0.625rem] leading-4 font-light">
                <span>{m.assistant.title}</span>
                <span>{m.assistant.prompt}</span>
              </span>
            </div>
            <Image
              src={m.assistant.wave}
              alt=""
              width={280}
              height={121}
              className="absolute inset-x-0 bottom-5 h-[108px] w-full object-cover"
            />
          </div>
        </div>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <div className="flex h-[72px] items-center justify-between">
            <div className="flex shrink-0 items-center gap-[60px]">
              <span className="bg-paper/10 px-2.5 py-2 text-small leading-4 font-bold tracking-[0.03em] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.8)]">
                {m.brand}
              </span>
              <span className="flex h-6 w-11 items-center rounded-full bg-paper p-0.5 text-ink">
                <span className="flex size-5 items-center justify-center rounded-full bg-ink/70 text-paper">
                  <MoonIcon size={12} />
                </span>
                <span className="flex size-5 items-center justify-center">
                  <SunIcon size={12} />
                </span>
              </span>
            </div>
            <span className="flex shrink-0 items-center pl-3">
              {m.team.map((src) => (
                <Image key={src} src={src} alt="" width={28} height={28} className="-ml-3 size-7 shrink-0 rounded-full object-cover" />
              ))}
              <span className="-ml-3 flex size-7 items-center justify-center rounded-full bg-paper text-ink">
                <PlusIcon size={10} weight="bold" />
              </span>
            </span>
            <div className="flex shrink-0 items-center gap-2.5 text-caption leading-none tracking-normal">
              <span className="flex h-[30px] w-[196px] items-center gap-2.5 rounded-full bg-paper/20 px-2 text-paper/50">
                <MagnifyingGlassIcon size={16} className="text-paper" />
                {m.search}
              </span>
              <span className={`${chip} size-[26px]`}>
                <BellIcon size={16} />
              </span>
              <span className={`${chip} h-[26px] gap-2.5 px-2`}>
                <DownloadSimpleIcon size={16} />
                {m.download}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-[51px]">
            <div className="flex w-[445px] shrink-0 flex-col items-start gap-[19px]">
              <div className="flex items-center gap-2.5">
                <span className="text-[1.1875rem] leading-none whitespace-nowrap">{m.heading}</span>
                <span className={`${chip} size-[26px]`}>
                  <CaretDownIcon size={16} />
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-[0.6875rem] leading-3">
                <span className="flex rounded-sm bg-paper/20 p-1">
                  {m.tabs.map((tab, i) => (
                    <span key={tab} className={`rounded-[8px] px-3.5 py-[5px] ${i === 0 ? "bg-paper text-ink/70" : ""}`}>
                      {tab}
                    </span>
                  ))}
                </span>
                <span className="flex h-[30px] items-center rounded-sm bg-paper/20 py-1 pr-1 pl-2">
                  <FadersHorizontalIcon size={16} />
                  <span className="py-[5px] pr-3.5 pl-1">{m.filters.label}</span>
                  <span className={`${chip} size-[17px] text-[0.5625rem]`}>{m.filters.count}</span>
                </span>
              </div>
              <div className="relative flex h-[100px] w-full flex-col gap-3 rounded-sm bg-paper/10 p-5 text-[0.8125rem] leading-3">
                <span>{m.interview.title}</span>
                {m.interview.rows.map((row) => (
                  <span key={row.label} className="flex gap-1">
                    <span className="text-paper/40">{row.label}</span>
                    {row.value}
                  </span>
                ))}
                <span className="absolute top-5 right-5 flex flex-col gap-0.5">
                  <i className="size-0.5 rounded-full bg-paper" />
                  <i className="size-0.5 rounded-full bg-paper" />
                  <i className="size-0.5 rounded-full bg-paper" />
                </span>
                <span className="absolute right-3 bottom-[27px] flex pl-[9px]">
                  {m.team.map((src) => (
                    <Image key={src} src={src} alt="" width={18} height={18} className="-ml-[9px] size-[18px] rounded-full object-cover" />
                  ))}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-start gap-5">
              <div className="h-[337px] w-[382px] overflow-hidden rounded-md bg-paper/20">
                <MockVideo src={m.video} />
              </div>
              <div className="flex flex-col gap-[5px] rounded-full bg-paper/20 p-[7px]">
                <span className={`${callButton} bg-paper/40`}>
                  <SquaresFourIcon size={17} weight="fill" />
                </span>
                <span className={`${callButton} bg-paper/40`}>
                  <VideoCameraIcon size={17} />
                </span>
                <span className={`${callButton} bg-paper/40`}>
                  <MicrophoneSlashIcon size={17} />
                </span>
                <span className={`${callButton} bg-paper/40`}>
                  <GearSixIcon size={17} />
                </span>
                <span className={`${callButton} bg-[#ff3b3b]`}>
                  <PhoneIcon size={18} weight="fill" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
