function GlowOrb({
    size = "medium",
    position = "default",
    intensity = "medium",
    className = "",
}) {
    return (
        <div
            className={
                `glow-orb glow-orb-${size} glow-orb-${position} glow-orb-${intensity} ${className}`.trim()
            }
            aria-hidden="true"
        />
    );
}


export default GlowOrb;