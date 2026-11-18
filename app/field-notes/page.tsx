import CinemaNav from "@/components/CinemaNav";
import Footer from "@/components/Footer";
import ArchiveClient from "@/components/field-notes/ArchiveClient";
import { getAllArticles } from "@/lib/field-notes";

// Revalidate every 5 minutes so newly published scheduled articles
// become visible without redeployment.
export const revalidate = 300;

export default function FieldNotesPage() {
  const all = [...getAllArticles().filter(a => !a.draft)];

  // The lead story must always be an editorial essay, not a TC guide.
  // If the most recent article by date is a Transaction Coordination article,
  // find the most recent editorial article and promote it to position 0.
  const editorialLead = all.find(a => a.section !== "Transaction Coordination");
  if (editorialLead && all[0]?.section === "Transaction Coordination") {
    const idx = all.indexOf(editorialLead);
    all.splice(idx, 1);
    all.unshift(editorialLead);
  }

  return (
    <div className="fn-page">
      <CinemaNav />
      <ArchiveClient articles={all} />
      <Footer />
    </div>
  );
}
