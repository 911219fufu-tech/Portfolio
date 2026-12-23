export default function ProjectVisual({
  title,
  subtitle,
  gradient,
  accent,
  image,
  imageVariant = "cover",
  imageBackground,
  logoCrop,
  imageAlt,
  className = "",
  showOverlay = true,
}) {
  const isContained = imageVariant === "logo" || imageVariant === "contain";

  if (image) {
    const logoClass = `absolute left-0 top-0 w-full object-contain px-5 ${showOverlay ? "h-[58%] pt-4" : "h-full py-5"}`;
    return (
      <div
        className={`relative ${imageVariant === "contain" ? "h-auto" : "h-full"} ${isContained && !showOverlay ? "min-h-0" : "min-h-[250px]"} overflow-hidden rounded-[1.75rem] ${imageVariant === "contain" ? "" : "border border-stone-200/70"} ${isContained ? "w-full min-w-0" : ""} ${imageVariant === "logo" ? "bg-[#25263d]" : "bg-stone-100"} ${className}`}
        style={imageBackground ? { backgroundColor: imageBackground } : undefined}
      >
        {logoCrop ? (
          <svg
            viewBox={logoCrop.viewBox}
            role="img"
            aria-label={`${title} logo`}
            className={logoClass}
          >
            <image href={image} width={logoCrop.width} height={logoCrop.height} />
          </svg>
        ) : (
          <img
            src={image}
            alt={imageAlt ?? `${title} ${imageVariant === "logo" ? "logo" : "project cover"}`}
            className={imageVariant === "logo"
              ? logoClass
              : imageVariant === "contain"
                ? "block h-auto w-full"
                : "h-full w-full object-cover object-top"}
          />
        )}
        {showOverlay ? (
          <>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(46,46,46,0.06)_0%,rgba(46,46,46,0.18)_48%,rgba(46,46,46,0.68)_100%)]" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
                {subtitle}
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-white sm:text-[1.75rem]">
                {title}
              </h3>
            </div>
          </>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={`relative h-full min-h-[250px] overflow-hidden rounded-[1.75rem] border border-white/30 ${className}`}
      style={{ backgroundImage: gradient }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.35),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(46,46,46,0.22),transparent_34%)]" />
      <div
        className="absolute right-5 top-5 h-24 w-24 rounded-[1.6rem] border border-white/40 bg-white/20 backdrop-blur-xl"
        style={{ boxShadow: `0 0 0 1px ${accent}` }}
      />
      <div className="absolute left-6 top-8 h-3 w-28 rounded-full bg-white/70" />
      <div className="absolute left-6 top-16 h-3 w-20 rounded-full bg-white/40" />
      <div className="absolute right-10 top-28 h-40 w-32 rounded-[1.6rem] border border-white/40 bg-white/20 shadow-card backdrop-blur-xl" />
      <div className="absolute left-6 right-6 top-24 rounded-[1.8rem] border border-white/40 bg-white/20 p-5 shadow-card backdrop-blur-xl">
        <div className="h-3 w-20 rounded-full bg-white/70" />
        <div className="mt-3 grid grid-cols-3 gap-3">
          <div className="h-20 rounded-2xl bg-white/60" />
          <div className="h-20 rounded-2xl bg-white/40" />
          <div className="h-20 rounded-2xl bg-white/20" />
        </div>
      </div>
      {showOverlay ? (
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/75">
            {subtitle}
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white sm:text-[1.75rem]">
            {title}
          </h3>
        </div>
      ) : null}
    </div>
  );
}
