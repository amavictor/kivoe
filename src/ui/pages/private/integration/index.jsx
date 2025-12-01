import { useState } from "react";
import { IntegrationCard } from "../../../components";

// Import app icons
import GoogleDrive from "../../../../assets/drive.png";
import Zoom from "../../../../assets/zoom.png";
import Slack from "../../../../assets/slack.png";
import GoogleCalendar from "../../../../assets/googleCalendar.png";
import GoogleDocs from "../../../../assets/googleDocs.png";
import Notion from "../../../../assets/notion.png";
import Gmail from "../../../../assets/gmail.png";

const Integration = () => {
    const [integrations, setIntegrations] = useState([
        {
            id: "google-drive",
            icon: GoogleDrive,
            title: "Google Drive",
            description: "Access presentation notes and meeting materials instantly",
            enabled: false,
        },
        {
            id: "zoom",
            icon: Zoom,
            title: "Zoom",
            description: "Seamless voice synthesis during video conferences",
            enabled: false,
        },
        {
            id: "slack",
            icon: Slack,
            title: "Slack",
            description: "Smart message drafting and voice-to-text in channels",
            enabled: false,
        },
        {
            id: "google-calendar",
            icon: GoogleCalendar,
            title: "Google Calendar",
            description: "Automatically launch Kivoe when meetings start",
            enabled: false,
        },
        {
            id: "google-docs",
            icon: GoogleDocs,
            title: "Google Docs",
            description: "Real-time writing assistance with voice input",
            enabled: false,
        },
        {
            id: "notion",
            icon: Notion,
            title: "Notion",
            description: "Create meeting notes and action items automatically",
            enabled: false,
        },
        {
            id: "gmail",
            icon: Gmail,
            title: "Gmail",
            description: "Professional email drafting with tone adjustment",
            enabled: false,
        },
    ]);

    const handleToggle = (id) => {
        setIntegrations((prev) =>
            prev.map((integration) =>
                integration.id === id
                    ? { ...integration, enabled: !integration.enabled }
                    : integration
            )
        );
    };

    return (
        <div className="w-full h-full flex flex-col !pb-10">
            <h6 className="!!text-2xl font-semibold !mb-6">Apps</h6>

            <div className="w-full">
                {integrations.map((integration) => (
                    <IntegrationCard
                        key={integration.id}
                        icon={integration.icon}
                        title={integration.title}
                        description={integration.description}
                        enabled={integration.enabled}
                        onChange={() => handleToggle(integration.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Integration;
