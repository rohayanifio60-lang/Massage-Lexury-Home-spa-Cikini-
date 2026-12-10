import { SPA_INFO } from '../data/spaData';
import { buildQuickWhatsAppUrl } from '../utils/spaBooking';

export function FloatingWhatsAppButton() {
  const whatsappHref = buildQuickWhatsAppUrl();

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat WhatsApp ${SPA_INFO.brandName} (${SPA_INFO.whatsappDisplay})`}
        className="group relative flex items-center gap-3 bg-[#0E2A47] hover:bg-[#0B2239] text-white border border-[#1E4976] rounded-2xl p-2.5 sm:px-3.5 sm:py-2.5 shadow-lg shadow-[#0E2A47]/20 hover:shadow-xl hover:shadow-[#0E2A47]/30 transition-all duration-300 ease-out hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
      >
        {/* Subtle expanding ring halo around the WhatsApp emblem */}
        <span className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#16A34A] text-white shrink-0">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-xl bg-[#22C55E] opacity-40 motion-safe:animate-ping pointer-events-none"
          />
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="relative w-5 h-5"
            aria-hidden="true"
          >
            <path d="M12.031 2C6.506 2 2.01 6.495 2.01 12.021c0 1.766.462 3.49 1.339 5.012L2 22l5.093-1.335a9.97 9.97 0 0 0 4.938 1.304h.004c5.524 0 10.02-4.496 10.02-10.021C22.055 6.495 17.556 2 12.031 2Zm5.832 14.212c-.246.693-1.44 1.326-1.995 1.404-.507.071-1.15.102-1.855-.123-.428-.136-.977-.317-1.678-.62-2.952-1.275-4.881-4.262-5.028-4.458-.147-.196-1.2-1.596-1.2-3.045 0-1.449.759-2.162 1.029-2.456.27-.294.588-.368.785-.368.196 0 .392.002.564.01.181.009.423-.069.662.505.246.588.834 2.037.907 2.185.074.147.123.319.025.515-.098.196-.147.319-.294.491-.147.171-.309.383-.441.515-.147.147-.3.307-.129.601.171.294.762 1.258 1.637 2.038 1.125 1.003 2.073 1.314 2.368 1.461.294.147.466.123.638-.074.172-.196.736-.859.932-1.153.196-.294.392-.245.662-.147.27.098 1.717.81 2.011.957.294.147.49.221.564.344.073.123.073.711-.173 1.404Z" />
          </svg>
        </span>

        {/* Visible label + smooth hover expansion details */}
        <span className="flex flex-col text-left pr-1 sm:pr-0.5">
          <span className="text-sm font-semibold leading-tight text-white">
            Chat WhatsApp
          </span>
          <span className="text-[11px] leading-tight text-[#BAE6FD] max-w-[140px] sm:max-w-0 sm:opacity-0 sm:group-hover:max-w-[160px] sm:group-hover:opacity-100 sm:group-focus-visible:max-w-[160px] sm:group-focus-visible:opacity-100 overflow-hidden whitespace-nowrap transition-all duration-300 ease-out tabular-nums">
            24 Jam · {SPA_INFO.whatsappDisplay}
          </span>
        </span>
      </a>
    </div>
  );
}
