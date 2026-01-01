import { useState } from "react";
import { Copy, Check, ExternalLink } from "lucide-react";
import { Modal } from "../../../../components/modal";
import { Button, AltButton } from "../../../../components";
import { generateMeetingId } from "../../../../services/webSocketService";

export const CreateMeetingDialog = ({ isOpen, onClose, onJoinMeeting }) => {
    const [meetingId] = useState(() => generateMeetingId());
    const [copied, setCopied] = useState(false);

    const meetingUrl = `kivoe.meet/${meetingId}`;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(meetingUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error('Failed to copy:', error);
        }
    };

    const handleJoinMeeting = () => {
        onJoinMeeting(meetingId, true); // true = isHost
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create Meeting Link" size="md">
            <div className="flex flex-col gap-6">
                <div>
                    <p className="text-text text-xs !mb-4">
                        Share this link with others to invite them to your meeting
                    </p>

                    <div className="flex items-center gap-2 bg-border/50 border border-border rounded-lg !p-4">
                        <div className="flex-1">
                            <p className="text-white text-sm font-mono break-all">
                                {meetingUrl}
                            </p>
                        </div>
                        <button
                            onClick={handleCopy}
                            className="flex-shrink-0 !p-2 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white"
                            title={copied ? "Copied!" : "Copy link"}
                        >
                            {copied ? <Check size={18} /> : <Copy size={18} />}
                        </button>
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <Button onClick={handleJoinMeeting}>
                        <ExternalLink size={16} />
                        Join Meeting Now
                    </Button>
                    <AltButton onClick={onClose}>
                        Close
                    </AltButton>
                </div>
            </div>
        </Modal>
    );
};
