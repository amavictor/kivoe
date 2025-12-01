import { SettingOption, optionsData } from "./components"


const Settings = () => {
    return (
        <div>
            {
                optionsData.map((option, index) => (
                    <SettingOption key={index} {...option} />
                ))  
           }
        </div>
    )
}

export default Settings
