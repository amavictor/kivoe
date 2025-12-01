import React from "react";
import { Switch } from "./switch";

export const IntegrationCard = ({ icon, title, description, enabled, onChange }) => {
    return (
        <div className="w-full flex items-center justify-between !p-4 bg-main-gray rounded-xl !mb-5">
            <div className="flex items-center gap-4">
                <img src={icon} alt={title} className="w-5 h-5 object-contain" />
                <div className="flex flex-col">
                    <h6 className="text-base font-medium">{title}</h6>
                    <p className="text-white/40 !text-xs mt-1">{description}</p>
                </div>
            </div>
            <Switch checked={enabled} onChange={onChange} />
        </div>
    );
};
