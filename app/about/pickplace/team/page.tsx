import { permanentRedirect } from "next/navigation";

export default function PickPlaceTeamRedirect() {
  permanentRedirect("/about/pickplace#team");
}
