import { useEffect } from "react";
import DownloadSoundbitesButton from "../../DownloadSoundbitesButton";
import "./ShutdownModal.scss";

type Props = {
  onClose: () => void;
};

function ShutdownModal({ onClose }: Props) {

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div id="ShutdownModal" onClick={onClose}>
      <div
        className="shutdown-modal-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="shutdown-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="shutdown-modal-x" aria-label="Close" onClick={onClose}>
          ×
        </button>
        <h2 id="shutdown-modal-title" className="shutdown-modal-header">
          H3Lore is Shutting Down
        </h2>
        <div className="shutdown-modal-body">
          <p>
            To all who are reading this, I originally planned on leaving this site up for the
            foreseeable future, as a safe place to reminesnce and have a few laughs. However, with
            Ethan coming back to the H3Podcast channel I find this site far too associated with
            him, and I simply cannot support him or his behavior any longer. So, I am taking the
            site down at the end of the week. If you wish to save any moments or soundbites, now is your chance to do so.
            <br/>
            <br/>
            <center><b>The site will officially go black this Sunday at 8PM EST</b></center>            
          </p>
          <hr/>
          <p>
            To Ethan,
            <br/>
            The mask you wore has completely shattered, and we now see you for exactly who you are:
            <br />
            <h4><b>A coward who is driven by nothing more than his anxiety.</b></h4>
          </p>
          <p>
            When you should have lifted your crew up, you instead tore them down.
            <br/>
            When you should have filled your wife's heart with love, you instead snapped it in half.
            <br/>
            And now, when you should be mending, you are lashing out.
            <br/>
            You've betrayed your wife, your crew, your fans, and yourself. You don't get to hide
            from that, not even behind a camera.
            <br/>
          </p>
          <p>
            If I can offer some advice, as someone who sincerely looked up you (Or at least the
            person you pretended to be). Go offline. Get some help. Focus on yourself. 
          </p>
          <p>
            Else, you'll just find yourself in the same place once again -
            Miserable. And still confused as to why.
          </p>
          <hr/>
          <p className="shutdown-modal-signature">
            With Peace and Love,
            <br />
            WaddlesJr
          </p>
        </div>
        <div className="shutdown-modal-actions">
          <DownloadSoundbitesButton className="shutdown-modal-download" />
          <button className="shutdown-modal-close" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShutdownModal;
