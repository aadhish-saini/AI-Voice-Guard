import {
    Mic,
    MicOff,
    PhoneOff,
    Volume2,
    VolumeX,
} from "lucide-react";

import Button from "../ui/Button";


function CallControls({
    muted = false,
    speakerOn = true,
    onMuteToggle,
    onSpeakerToggle,
    onEndCall,
    disabled = false,
}) {
    return (
        <div className="call-controls">

            <div className="call-controls-secondary">

                <Button
                    variant="secondary"
                    size="large"
                    icon={
                        muted
                            ? MicOff
                            : Mic
                    }
                    onClick={
                        onMuteToggle
                    }
                    disabled={disabled}
                    aria-label={
                        muted
                            ? "Unmute microphone"
                            : "Mute microphone"
                    }
                >
                    {muted
                        ? "Unmute"
                        : "Mute"}
                </Button>


                <Button
                    variant="secondary"
                    size="large"
                    icon={
                        speakerOn
                            ? Volume2
                            : VolumeX
                    }
                    onClick={
                        onSpeakerToggle
                    }
                    disabled={disabled}
                    aria-label={
                        speakerOn
                            ? "Turn speaker off"
                            : "Turn speaker on"
                    }
                >
                    {speakerOn
                        ? "Speaker"
                        : "Speaker off"}
                </Button>

            </div>


            <Button
                variant="danger"
                size="large"
                icon={PhoneOff}
                onClick={onEndCall}
                disabled={disabled}
                className="call-end-button"
                aria-label="End call"
            >
                End Call
            </Button>

        </div>
    );
}


export default CallControls;