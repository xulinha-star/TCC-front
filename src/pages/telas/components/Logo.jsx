import moniLogo from "../../../assets/logo png.png";

export function Logo() {
  return (
    <div className="logo" aria-label="MONI">
      <img className="logo-image" src={moniLogo} alt="MONI — Monitoramento Online de Idosos" />
    </div>
  );
}
