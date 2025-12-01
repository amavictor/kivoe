import { AltButton, Input } from "../../../components";
import { Plus } from "lucide-react";
import { ActivityCard, Empty } from "./component";


const Activity = () => {
    return (
        <div className="w-full h-full">
            <section className="w-full flex justify-end">
                <div className="w-40">
                    <AltButton> Create Meeting</AltButton>
                </div>
            </section>

            <section className="w-full !mt-5">
                <Input search placeholder="Search activity..." />
                <p className="text-text !mt-4 !text-xxs">You have 29 previous sessions with Kivoe</p>
            </section>
            

            <section className="w-full !mt-5">
                <ActivityCard/>
                <ActivityCard/>
                <ActivityCard/>
            </section>
        </div>
    );
};

export default Activity;