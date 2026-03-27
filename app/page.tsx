import { CreatorForm } from "@/components/CreatorForm";
import { HomePageBackground } from "@/components/HomePageBackground";
import { YouTubeAudioPlayer } from "@/components/YouTubeAudioPlayer";
import { HOME_PARTY_VIDEO_ID } from "@/lib/invite";

export default function Home() {
  return (
    <div className="relative flex h-dvh flex-col overflow-hidden">
      <HomePageBackground />
      <YouTubeAudioPlayer
        videoId={HOME_PARTY_VIDEO_ID}
        videoUrl="https://www.youtube.com/watch?v=mIsnIt1p978"
        variant="creator"
        autoplay
      />
      <div className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-y-contain">
        <CreatorForm />
      </div>
    </div>
  );
}
