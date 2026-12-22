export function Preview({ slug }: { slug: string }) {
  return (
    <div className={`preview ${slug}`}>
      <span className={`comic-reaction comic-${slug}`} aria-hidden="true">{slug === "medara" ? "All connected!" : slug === "chapelflow" ? "You’re in!" : "Fresh drop!"}<svg viewBox="0 0 42 30" focusable="false"><path d="M5 18l8 8L36 4" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
      <div className="preview-bar">
        <b>
          {slug === "medara"
            ? "MEDARA / CARE DESK"
            : slug === "chapelflow"
              ? "CHAPELFLOW / CHECK IN"
              : "SCENDEY / STUDIO"}
        </b>
        <span>Concept preview</span>
      </div>
      {slug === "medara" ? (
        <>
          <h3>A visit. One clear timeline.</h3>
          <div className="mock-grid">
            <div>
              <small>APPOINTMENT QUEUE</small>
              {["Ayo · 09:30", "Bisi · 09:45", "Tolu · 10:00"].map((x) => (
                <p key={x} className="mock-row">
                  {x}
                  <span>Scheduled</span>
                </p>
              ))}
            </div>
            <div>
              <small>VISIT 024</small>
              <p>● Registered</p>
              <p>│ Consultation</p>
              <p>│ Lab request</p>
              <p>○ Review</p>
            </div>
          </div>
        </>
      ) : slug === "chapelflow" ? (
        <>
          <h3>A moment to check in.</h3>
          <div className="mock-grid">
            <div
              className="qr"
              aria-label="Nonfunctional illustrative QR pattern"
            >
              ▦
            </div>
            <div>
              <small>SAMPLE ID · DEMO/024</small>
              <h4>Sunday service</h4>
              <p>Illustrative check-in</p>
              <p className="mock-row">Attendance record →</p>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="drop">
            <strong>
              THE SCENE
              <br />
              DEY HERE.
            </strong>
            <span>
              DROP 001
              <br />
              FICTIONAL COLLECTION
            </span>
          </div>
          <div className="mock-row">
            Studio inventory <span>Sample tee / 12 units</span>
          </div>
        </>
      )}
      <small>Fictional sample data · Design intent</small>
    </div>
  );
}
