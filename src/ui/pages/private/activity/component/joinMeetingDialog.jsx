import { useState } from "react";
import { LogIn } from "lucide-react";
import { Modal } from "../../../../components/modal";
import { Button, AltButton, Input } from "../../../../components";

export const JoinMeetingDialog = ({ isOpen, onClose, onJoinMeeting }) => {
    const [meetingInput, setMeetingInput] = useState("");
    const [error, setError] = useState("");

    const extractMeetingId = (input) => {
        // Remove whitespace
        const cleaned = input.trim();

        // If it's a full URL like "kivoe.meet/xxx-xxxx-xxx"
        if (cleaned.includes("kivoe.meet/")) {
            const parts = cleaned.split("kivoe.meet/");
            return parts[1]?.trim();
        }

        // If it's just the meeting ID like "xxx-xxxx-xxx"
        if (/^[a-z]{3}-[a-z]{4}-[a-z]{3}$/.test(cleaned)) {
            return cleaned;
        }

        return null;
    };

    const handleJoin = () => {
        const meetingId = extractMeetingId(meetingInput);

        if (!meetingId) {
            setError("Please enter a valid meeting code or link");
            return;
        }

        onJoinMeeting(meetingId, false); // false = not host
        onClose();
        setMeetingInput("");
        setError("");
    };

    const handleInputChange = (value) => {
        setMeetingInput(value);
        setError(""); // Clear error when user types
    };

    const handleClose = () => {
        onClose();
        setMeetingInput("");
        setError("");
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="Join Meeting" size="md">
            <div className="flex flex-col gap-6">
                <div>
                    <p className="text-text text-xs !mb-4">
                        Enter a meeting code or paste a meeting link
                    </p>

                    <Input
                        placeholder="xxx-xxxx-xxx or kivoe.meet/xxx-xxxx-xxx"
                        onValueChange={handleInputChange}
                        defaultValue={meetingInput}
                    />

                    {error && (
                        <p className="text-red-400 text-xxs !mt-2">
                            {error}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-3">
                    <Button
                        onClick={handleJoin}
                        disabled={!meetingInput.trim()}
                    >
                        <LogIn size={16} />
                        Join Meeting
                    </Button>
                    <AltButton onClick={handleClose}>
                        Cancel
                    </AltButton>
                </div>
            </div>
        </Modal>
    );
};
