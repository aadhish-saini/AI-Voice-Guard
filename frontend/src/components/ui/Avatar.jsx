import { UserRound } from "lucide-react";


function Avatar({
    src,
    name = "Unknown User",
    size = "medium",
    status,
    alt,
}) {
    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join("")
        .toUpperCase();


    return (
        <div
            className={`avatar avatar-${size}`}
            title={name}
        >

            {src ? (
                <img
                    src={src}
                    alt={alt || name}
                    className="avatar-image"
                />
            ) : (
                <div className="avatar-fallback">
                    {initials || (
                        <UserRound size={18} />
                    )}
                </div>
            )}


            {status && (
                <span
                    className={`avatar-status avatar-status-${String(
                        status
                    ).toLowerCase()}`}
                />
            )}

        </div>
    );
}


export default Avatar;