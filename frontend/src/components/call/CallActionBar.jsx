import {
    MoreHorizontal,
    ShieldCheck,
} from "lucide-react";

import Button from "../ui/Button";


function CallActionBar({
    protectionActive = true,
    onProtectionClick,
    onMoreClick,
}) {
    return (
        <div className="call-action-bar">

            <Button
                variant={
                    protectionActive
                        ? "success"
                        : "secondary"
                }
                size="medium"
                icon={ShieldCheck}
                onClick={onProtectionClick}
            >
                {protectionActive
                    ? "Protection Active"
                    : "Enable Protection"}
            </Button>


            <Button
                variant="ghost"
                size="medium"
                icon={MoreHorizontal}
                onClick={onMoreClick}
                aria-label="More call options"
            >
                More
            </Button>

        </div>
    );
}


export default CallActionBar;