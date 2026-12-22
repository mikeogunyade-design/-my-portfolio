import { publicAssetExists } from "@/lib/assets";
import { personal } from "@/data/personal";
export const metadata = { title: "CV", robots: { index: false } };
export default function Resume() {
  return (
    <section className="case">
      <h1>Curriculum vitae</h1>
      {publicAssetExists(personal.publicCvPath) ? (
        <>
          <a className="primary" href={personal.publicCvPath!} download>
            Download CV
          </a>
          <a
            href={personal.publicCvPath!}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open CV in a new tab
          </a>
          <object
            data={personal.publicCvPath!}
            type="application/pdf"
            width="100%"
            height="800"
          >
            <p>The preview is unavailable. Use the download link above.</p>
          </object>
        </>
      ) : (
        <p>A public CV is not available yet. Please get in touch by email.</p>
      )}
    </section>
  );
}
