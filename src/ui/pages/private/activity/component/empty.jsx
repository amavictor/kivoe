import { AltButton, Button } from "../../../../components";
import Meeting from "../../../../../assets/meeting.png";



export const Empty = ({ onCreateMeeting, onJoinMeeting, onViewActivities }) => {
    return (
        <div className="w-full h-full flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="flex flex-col items-center">
                    <img src={Meeting} alt="Meeting" />
                    <h6 className="text-2xl font-semibold">Your conversations start here</h6>
                    <p className="text-text text-xxs">Connect with others, start your first meeting.</p>
                </div>

                <div className="flex flex-col items-center gap-4 !mt-5">
                    <Button onClick={onCreateMeeting}>Create Meeting Link</Button>
                    <AltButton onClick={onJoinMeeting}>Enter a Code or Link</AltButton>
                    <AltButton onClick={onViewActivities}>View Activities</AltButton>
                </div>
            </div>
        </div>
    );
}