import { useState } from "react";
import { useDataContext } from "../context/DataContext";
import { downloadSoundbitesZip } from "../Helpers/downloadSoundbitesZip";

type Props = {
  className?: string;
};

function DownloadSoundbitesButton({ className }: Props) {
  const { soundbites } = useDataContext();
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [failed, setFailed] = useState(false);

  const handleDownload = async () => {
    setFailed(false);
    setProgress({ done: 0, total: 0 });
    try {
      await downloadSoundbitesZip(
        soundbites.map((sb) => sb.sound),
        setProgress
      );
    } catch (e) {
      console.error(e);
      setFailed(true);
    } finally {
      setProgress(null);
    }
  };

  const label = progress
    ? progress.total > 0
      ? `Building zip... ${progress.done}/${progress.total}`
      : "Building zip..."
    : failed
    ? "Download failed - try again"
    : "Download All Soundbites (.zip)";

  return (
    <button
      className={className}
      onClick={handleDownload}
      disabled={progress !== null || soundbites.length === 0}
    >
      {label}
    </button>
  );
}

export default DownloadSoundbitesButton;
