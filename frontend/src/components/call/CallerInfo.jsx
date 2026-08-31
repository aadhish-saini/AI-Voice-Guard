import { ShieldCheck, UserRound } from "lucide-react";

import Avatar from "../ui/Avatar";
import Badge from "../ui/Badge";


function CallerInfo({
    name = "Unknown Caller",
    phoneNumber = "",
    avatar,
    verified = false,
    duration = "00:00",
}) {
    return (
        <div className="caller-info">

            <div className="caller-info-avatar">
                <Avatar
                    src={avatar}
                    name={name}
                    size="large"
                    status={
                        verified
                            ? "active"
                            : undefined
                    }
                />
            </div>


            <div className="caller-info-details">

                <div className="caller-info-name-row">

                    <h2>
                        {name}
                    </h2>

                    {verified && (
                        <Badge
                            variant="success"
                            size="small"
                            dot
                        >
                            Verified
                        </Badge>
                    )}

                </div>


                <div className="caller-info-number">

                    <UserRound size={15} />

                    <span>
                        {phoneNumber ||
                            "Number unavailable"}
                    </span>

                </div>


                {verified && (
                    <div className="caller-info-security">

                        <ShieldCheck size={15} />

                        <span>
                            Caller identity verified
                        </span>

                    </div>
                )}

            </div>


            <div className="caller-info-duration">

                <span>
                    Call duration
                </span>

                <strong>
                    {duration}
                </strong>

            </div>

        </div>
    );
}


export default CallerInfo;