export const projects = [
  {
    slug: "medara",
    name: "MEDARA",
    category: "Healthcare",
    stage: "Design concept",
    description:
      "MEDARA proposes a shared timeline for hospital visits, so reception, clinicians, lab staff and billing can see where a patient is in the process and what needs to happen next.",
    example:
      "If a clinician requests a lab test, the next team can see the request under the same visit and the clinician can review the result when it is ready.",
    problem:
      "How does a hospital keep one visit together across several departments?",
    users:
      "Patients moving through a visit and the reception, clinical, lab and billing staff handling each stage.",
    scenario:
      "A patient arrives for a consultation. The clinician requests a lab test before deciding what follow-up is needed.",
    steps: [
      {
        title: "Registration",
        detail:
          "Reception creates or finds the patient record and starts a visit.",
      },
      {
        title: "Appointment",
        detail:
          "Reception assigns a time or queue position so the clinic can see who is waiting.",
      },
      {
        title: "Consultation",
        detail:
          "The clinician reviews the visit details and records the next action.",
      },
      {
        title: "Lab request",
        detail:
          "The lab receives a request tied to that visit and adds the result when ready.",
      },
      {
        title: "Result review",
        detail:
          "The clinician reviews the result and records the next step in the patient’s care.",
      },
      {
        title: "Billing",
        detail:
          "Billing checks the services recorded against the visit before preparing the charges.",
      },
    ],
    intent:
      "One visit timeline would show what has happened, what is pending and which department acts next. Staff would see only the information their roles require.",
    scope:
      "This case study covers a single visit. Pharmacy, nursing, inventory, reporting and patient access are wider areas to validate. A key design question is how to handle pending results and limit who can view or edit patient information.",
  },
  {
    slug: "chapelflow",
    name: "ChapelFlow",
    category: "University chapel management",
    stage: "Attendance workflow concept",
    description:
      "ChapelFlow proposes a way for students to check in at chapel and for authorised workers to see attendance by programme, using a matriculation number and an event QR code.",
    example:
      "A student scans the code at a service, and the worker’s report shows which student checked in and which service the record belongs to.",
    problem:
      "How can chapel workers turn a quick check-in into a record they can trust?",
    users:
      "Students attending chapel and authorised workers who organise programmes and review attendance.",
    scenario:
      "A student arrives for a chapel service and needs to check in. Later, a worker needs to review attendance for that service.",
    steps: [
      {
        title: "Identify the student",
        detail:
          "The student signs in with their matriculation number so the check-in can be linked to a student record.",
      },
      {
        title: "Check in to the service",
        detail: "The student scans the QR code for that programme.",
      },
      {
        title: "Record attendance",
        detail:
          "The proposed flow links the student to the specific service and confirms the check-in.",
      },
      {
        title: "Review the report",
        detail:
          "An authorised worker opens the attendance report for that programme.",
      },
    ],
    intent:
      "Linking each check-in to a student and programme would give workers a useful attendance record without asking students to re-enter their details at every service.",
    scope:
      "This case study focuses on attendance. Duplicate scans, missed check-ins and access to student records are open design questions. Announcements, sermons and uploads are outside the walkthrough.",
  },
  {
    slug: "scendey",
    name: "SCENDEY",
    category: "Nigerian culture and commerce",
    stage: "Product strategy and planning",
    description:
      "SCENDEY proposes a way for independent Nigerian fashion brands to sell limited releases online and hand over orders at pop-ups, with shoppers and merchants following the same order.",
    example:
      "A shopper follows a social link, pays for a tee and collects it at a pop-up. The merchant can see that the item is spoken for before the shopper arrives.",
    problem:
      "How does a sale that starts on social media end with the right item in the shopper’s hands?",
    users:
      "Independent Nigerian fashion brands managing stock, shoppers buying limited releases and event teams handling pickup.",
    scenario:
      "A brand announces a limited tee on social media. A shopper wants to buy their size before the pop-up and collect it at the venue.",
    steps: [
      {
        title: "Discover the drop",
        detail:
          "The shopper follows a social link to Drops and looks up the available sizes and pickup details.",
      },
      {
        title: "Place the order",
        detail: "They choose a size and select pop-up pickup at checkout.",
      },
      {
        title: "Confirm payment",
        detail: "The shopper receives an order confirmation after payment.",
      },
      {
        title: "Update stock",
        detail:
          "Studio shows the paid order and updates the stock available to other shoppers.",
      },
      {
        title: "Collect at the pop-up",
        detail:
          "The event team finds the order in Live and marks it collected when the item changes hands.",
      },
    ],
    intent:
      "Drops handles discovery and shopping, Studio handles orders and stock, Live connects events with pickup, and Control is planned for moderation and support.",
    scope:
      "The proposed commerce pilot centres on ordering, payment, inventory and pickup. Ticketing and AI are ideas for later phases. The pilot still needs to test how merchants handle cancellations, missed pickups and stock shared with in-person buyers.",
  },
] as const;
