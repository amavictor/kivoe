import { Copy, Calendar, Clock } from "lucide-react";
import { MarkdownViewer } from "../../../components";

const Details = () => {
    const meetingData = {
        title: "Client Presentation Review with Sarah on Zoom",
        platform: "Zoom",
        date: "15th July, 2025",
        time: "10:00am - 12:43pm",
        summary: `Victor and Sarah explored the functionality of Kivoe, a revolutionary desktop application focused on inclusive communication:

• Kivoe monitors and analyses all on-screen activity during meetings
• If distracted, users can request "Give me helpful information" for a concise summary of the meeting's content
• Kivoe operates independently and is compatible with most platforms
• Real-time ASL translation with 96% accuracy achieved.`,
        actionItems: `Victor will demonstrate or further explain how to request meeting information from Kivoe if needed`,
        kivoeOverview: `• Described as a translational desktop application
• Monitors and analyzes everything happening on the user's screen
• Compatible with almost all platforms due to its independent nature`,
        tips1: `• During a meeting, if the user is distracted, they can ask Kivoe for helpful information
• The command "Give me helpful information" prompts Kivoe to provide a brief summary of the meeting's content
• Kivoe analyzes the meeting and delivers a concise recap of what occurred`,
        tips2: `• Intended to help users quickly catch up if they miss part of a meeting
• Designed to be accessible and functional across different systems
• Works seamlessly across various meeting platforms`
    };

    const handleCopy = () => {
        // Copy logic here
        navigator.clipboard.writeText(meetingData.title);
    };

    return (
        <div className="w-full h-full flex flex-col gap-4 !pb-10">
            {/* Header Section */}
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="!text-2xl font-semibold !mb-3">{meetingData.title}</h1>
                    <div className="flex items-center gap-4 text-text">
                        <div className="flex items-center gap-2">
                            <div className="bg-primary w-6 h-6 rounded flex items-center justify-center">
                                <span className="text-white text-xs font-bold">Z</span>
                            </div>
                            <span className="!text-xs">{meetingData.platform}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span className="!text-xs">{meetingData.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={16} />
                            <span className="!text-xs">{meetingData.time}</span>
                        </div>
                    </div>
                </div>
                <Copy
                    size={20}
                    className="cursor-pointer hover:opacity-70 transition-opacity text-native-gray flex-shrink-0"
                    onClick={handleCopy}
                />
            </div>

            {/* Summary Section */}
            <section className="bg-main-gray w-full rounded-xl !p-6">
                <h6 className="text-base font-semibold !mb-4">Summary</h6>
                <MarkdownViewer content={meetingData.summary} />
            </section>

            {/* Action Items Section */}
            <section className="bg-main-gray w-full rounded-xl !p-6">
                <h6 className="text-base font-semibold !mb-4">Action Items</h6>
                <MarkdownViewer content={meetingData.actionItems} />
            </section>

            {/* Kivoe Overview Section */}
            <section className="bg-main-gray w-full rounded-xl !p-6">
                <h6 className="text-base font-semibold !mb-4">kivoe Overview</h6>
                <MarkdownViewer content={meetingData.kivoeOverview} />
            </section>

            {/* Tips Section 1 */}
            <section className="bg-main-gray w-full rounded-xl !p-6">
                <h6 className="text-base font-semibold !mb-4">Tips</h6>
                <MarkdownViewer content={meetingData.tips1} />
            </section>

            {/* Tips Section 2 */}
            <section className="bg-main-gray w-full rounded-xl !p-6 !mb-10">
                <h6 className="text-base font-semibold !mb-4">Tips</h6>
                <MarkdownViewer content={meetingData.tips2} />
            </section>
        </div>
    );
};

export default Details;
