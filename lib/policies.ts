// Draft copy. The original Wix pages only held template text, so the studio
// should review and replace these sections with its own terms.
export type Policy = { title: string; updated: string; sections: { heading: string; body: string }[] };

export const terms: Policy = {
  title: "Terms & Conditions",
  updated: "2026",
  sections: [
    { heading: "Bookings", body: "Classes and private sessions are booked through WhatsApp. A booking is confirmed once the studio replies." },
    { heading: "Packages", body: "Class packs and private packages are personal and non-transferable unless the studio agrees otherwise." },
    { heading: "Health", body: "Please tell your instructor about any injury, pregnancy or medical condition before class. You train at your own responsibility." },
    { heading: "Studio etiquette", body: "Arrive a few minutes early, wear grip socks, and keep phones on silent during class." },
  ],
};

export const refund: Policy = {
  title: "Refund Policy",
  updated: "2026",
  sections: [
    { heading: "Cancellations", body: "Need to cancel or reschedule? Message us on WhatsApp as early as possible so we can offer your spot to someone else." },
    { heading: "Refunds", body: "Refund requests for unused sessions or packages are reviewed case by case. Contact the studio with your booking details." },
    { heading: "Contact", body: "WhatsApp +62 811 369 168 or email 369pilatesbali@gmail.com." },
  ],
};

export const privacy: Policy = {
  title: "Privacy Policy",
  updated: "2026",
  sections: [
    { heading: "What we collect", body: "Only the details you share when booking, such as your name, phone number and any health notes for your instructor." },
    { heading: "How we use it", body: "To manage bookings and keep your sessions safe. We never sell your data." },
    { heading: "Your rights", body: "Ask us at any time to view, update or delete your information." },
  ],
};
