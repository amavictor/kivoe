import { useState } from "react";
import { AltButton, Input } from "../../../components";
import { ActivityCard, Empty } from "./component";
import { CreateMeetingDialog } from "./component/createMeetingDialog";
import { JoinMeetingDialog } from "./component/joinMeetingDialog";
import { webSocketService } from "../../../services/webSocketService";

const Activity = () => {
    const [showEmptyView, setShowEmptyView] = useState(true);
    const [showCreateDialog, setShowCreateDialog] = useState(false);
    const [showJoinDialog, setShowJoinDialog] = useState(false);
    const [activities] = useState([]); // TODO: Load from state/API

    const handleCreateMeeting = () => {
        setShowCreateDialog(true);
    };

    const handleJoinMeeting = async (meetingId, isHost) => {
        try {
            await webSocketService.connect(meetingId, isHost);
            console.log(`${isHost ? 'Created' : 'Joined'} meeting:`, meetingId);
            // TODO: Navigate to meeting view or update UI
        } catch (error) {
            console.error('Failed to join meeting:', error);
            // TODO: Show error to user
        }
    };

    const handleViewActivities = () => {
        setShowEmptyView(false);
    };

    if (showEmptyView) {
        return (
            <>
                <Empty
                    onCreateMeeting={handleCreateMeeting}
                    onJoinMeeting={() => setShowJoinDialog(true)}
                    onViewActivities={handleViewActivities}
                />
                <CreateMeetingDialog
                    isOpen={showCreateDialog}
                    onClose={() => setShowCreateDialog(false)}
                    onJoinMeeting={handleJoinMeeting}
                />
                <JoinMeetingDialog
                    isOpen={showJoinDialog}
                    onClose={() => setShowJoinDialog(false)}
                    onJoinMeeting={handleJoinMeeting}
                />
            </>
        );
    }

    return (
        <div className="w-full h-full">
            <section className="w-full flex justify-end">
                <div className="w-40">
                    <AltButton onClick={handleCreateMeeting}>Create Meeting</AltButton>
                </div>
            </section>

            <section className="w-full !mt-5">
                <Input search placeholder="Search activity..." />
                <p className="text-text !mt-4 !text-xxs">
                    {activities.length > 0
                        ? `You have ${activities.length} previous sessions with Kivoe`
                        : 'No previous sessions yet'}
                </p>
            </section>

            <section className="w-full !mt-5">
                {activities.length > 0 ? (
                    <>
                        <ActivityCard />
                        <ActivityCard />
                        <ActivityCard />
                    </>
                ) : (
                    <div className="w-full !py-12 text-center">
                        <p className="text-text text-sm">No activities to show</p>
                        <button
                            onClick={() => setShowEmptyView(true)}
                            className="text-primary text-xs !mt-2 hover:underline"
                        >
                            Start your first meeting
                        </button>
                    </div>
                )}
            </section>

            <CreateMeetingDialog
                isOpen={showCreateDialog}
                onClose={() => setShowCreateDialog(false)}
                onJoinMeeting={handleJoinMeeting}
            />
            <JoinMeetingDialog
                isOpen={showJoinDialog}
                onClose={() => setShowJoinDialog(false)}
                onJoinMeeting={handleJoinMeeting}
            />
        </div>
    );
};

export default Activity;