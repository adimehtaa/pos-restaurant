import React from 'react'

const MiniCard = ({ title, icons, number, footerNum }) => {
  const isEarnings = title === "Total Earnings"

  return (
    <div className="p-4 bg-[var(--surface-card)] rounded-lg w-[50%]">
      <div className="flex items-start justify-between">
        <h1 className="text-[var(--text-primary)] text-base font-semibold tracking-wide">
          {title}
        </h1>

        <span
          className={`text-2xl
            ${isEarnings
              ? "text-[var(--accent-success)]"
              : "text-[var(--accent-warning)]"}
          `}
        >
          {icons}
        </span>
      </div>

      <h1 className="text-[var(--text-primary)] text-3xl font-bold mt-2">
        {number}
      </h1>

      <p className="text-sm text-[var(--text-primary)] mt-1">
        <span className="text-[var(--text-success)]">
          {footerNum}%
        </span>{" "}
        than yesterday
      </p>
    </div>
  )
}

export default MiniCard