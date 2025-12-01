import Purple from "../../../assets/purple.png"
import Google from "../../../assets/google.png"
import { AudioLines, Hand, Lock, Sparkles, Mail } from "lucide-react";
import { Link } from "react-router-dom";


const featureHighlights = [
  {
    text: "Private & secure overlay",
    icon: <Lock size={16} className="text-black" />,
    color: "bg-cyan-400",
  },
  {
    text: "Real-time sign language translation",
    icon: <Hand size={16} className="text-black" />,
    color: "bg-amber-500",
   },
  {
    text: "AI-powered  meeting assistance",
    icon: <Sparkles size={16} className="text-black" />,
    color: "bg-purple-400",
   },
  {
    text: "Voice synthesis & recognition",
    icon: <AudioLines size={16} className="text-black" />,
    color: "bg-blue-500",
   },
];

const Onboard = () => {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center overflow-hidden">
      <div className="flex flex-col px-6 text-center">
        <h1 className="text-4xl font-bold">Hi, Welcome to Kiveo</h1>
        <p className="text-xs !mt-2">Your AI assistant for inclusive communication</p>
        <div className="!mt-5 grid w-full max-w-[480px] grid-cols-1 !px-10 gap-4 self-center sm:grid-cols-2">
          {featureHighlights.map(({ text, color, icon }, index) => (
            <div
              key={index}
              className="flex flex-col items-center !h-[120px] gap-2 rounded-lg border border-white/15 bg-white/5 !py-4 text-white backdrop-blur-md transition-colors"
            >
              <div className={`flex h-8 w-8 items-center justify-center bg-purpl rounded-full ${color}`}>
                {icon}
              </div>
              <p className="text-sm">{text}</p>
            </div>
          ))}
        </div>

        <div className="flex w-full flex-col gap-3 !px-10 !mt-5">
          <Link to={"/login"} className="flex w-full items-center justify-center !cursor-pointer gap-2 bg-main-gray !px-6 !py-2 rounded-xl">
            <Mail size={16} />
            <p>Log in with email & password</p>
          </Link>
          <Link to={"/login"} className="flex w-full items-center justify-center !cursor-pointer gap-2 bg-main-gray !px-6 !py-2 rounded-xl">
            <img src={Google} className="w-5 h-5" />
            <p>Continue with Google</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Onboard;
