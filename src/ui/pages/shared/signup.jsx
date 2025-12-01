
import Google from "../../../assets/google.png"
import { LockKeyhole, Mail, User } from "lucide-react"
import { Input } from "../../components"

const Signup = () => {
    return (
        <div className="flex h-full w-full flex-col items-center justify-center overflow-hidden">
            <div className="flex flex-col px-6 text-center">
                <h1 className="text-4xl font-bold">Get started with Kiveo</h1>
                <p className="text-xs !mt-2">Experience AI like never before</p>
                <div className="flex w-full flex-col gap-3 !px-10 !mt-5">
                    <Input
                        placeholder="Fullname"
                        icon={<User size={16} />}
                    />
                    <Input
                        placeholder="Email"
                        icon={<Mail size={16} />}
                    />
                    <Input
                        placeholder="Password"
                        type="password"
                        icon={<LockKeyhole size={16} />}
                    />
                    <Input
                        placeholder="Confirm Password"
                        type="password"
                        icon={<LockKeyhole size={16} />}
                    />
                    <div className="w-full flex items-center justify-center">
                        <div className="border border-t-[1px] border-border w-full" />
                        <p className="text-xs !mx-2">or</p>
                        <div className="border border-t-[1px] border-border w-full" />

                    </div>
                    <div to={"/login"} className="flex w-full items-center justify-center !cursor-pointer gap-2 bg-main-gray !px-6 !py-2 rounded-xl">
                        <img src={Google} className="w-5 h-5" />
                        <p>Continue with Google</p>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default Signup;
