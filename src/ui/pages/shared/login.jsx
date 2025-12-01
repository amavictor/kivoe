import Google from "../../../assets/google.png"
import { LockKeyhole, Mail } from "lucide-react"
import { Input, AltButton } from "../../components"
import { Link } from "react-router-dom";


const Login = () => {
    return (
        <div className="flex h-full w-full flex-col items-center justify-center overflow-hidden">
            <div className="flex flex-col px-6 text-center">
                <h1 className="text-4xl font-bold">Welcome back to Kiveo</h1>
                <p className="text-xs !mt-2">Your AI assistant for inclusive communication</p>
                <div className="flex w-full flex-col gap-3 !px-10 !mt-5">
                    <Input
                        placeholder="Email"
                        icon={<Mail size={16} />}
                    />
                    <Input
                        placeholder="Password"
                        type="password"
                        icon={<LockKeyhole size={16} />}
                    />
                    <div className="w-full flex items-center justify-center">
                        <div className="border border-t-[1px] border-border w-full" />
                        <p className="text-xs !mx-2">or</p>
                        <div className="border border-t-[1px] border-border w-full" />

                    </div>
                    <AltButton imgSrc={Google} imgAlt="Google logo">
                        Continue with Google
                    </AltButton>

                    <p className="!mt-5 text-xs">New to Kivoe? <span className="cursor-pointer text-primary"><Link to={"/signup"}>Sign up</Link></span></p>
                </div>
            </div>
        </div>
    )
};

export default Login;
