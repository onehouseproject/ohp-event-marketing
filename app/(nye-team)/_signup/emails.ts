// The emails a signup sends: one to staff, one to the person who signed up. Each is written once
// as paragraphs and rendered to plain text and to HTML, with everything typed escaped.

import { PARTNER, PHONE_TEAM } from "../recruit.ts";

export type Email = { to: string[]; replyTo: string[]; subject: string; text: string; html: string };

export type PartnerSignup = {
  audience: "partners";
  person: { firstName: string; lastName: string; email: string; phone: string; business: string };
  reward: "cash" | "tickets";
  code: string;
  link: string;
};

export type CallerSignup = {
  audience: "sales";
  person: { firstName: string; email: string; phone: string };
  link: string;
};

/** A paragraph, a link on its own line, or lines kept together (a list of details). */
type Block = string | { href: string } | { lines: string[] };

/** "a, b and c". */
function list(items: string[]): string {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

export function rewardLine(reward: "cash" | "tickets"): string {
  if (reward === "cash") return `Your reward: cash. $${PARTNER.cashPerSale} for every sale, starting with your first.`;
  const steps = PARTNER.ladder.map((s, i) => `${s.sales}${i === 0 ? " sales earn" : " earn"} ${s.reward}`);
  return `Your reward: free tickets. ${list(steps)}. You get your highest reward.`;
}

function escape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function render(blocks: Block[]): { text: string; html: string } {
  const text = blocks
    .map((b) => (typeof b === "string" ? b : "href" in b ? b.href : b.lines.join("\n")))
    .join("\n\n");
  const html = blocks
    .map((b) => {
      if (typeof b === "string") return `<p>${escape(b)}</p>`;
      if ("href" in b) return `<p><a href="${escape(b.href)}">${escape(b.href)}</a></p>`;
      return `<p>${b.lines.map(escape).join("<br>")}</p>`;
    })
    .join("\n");
  return { text, html };
}

/** "(256) 555-0100" from "+12565550100". */
function phone(e164: string): string {
  const d = e164.replace(/\D/g, "").slice(-10);
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

const rewardName = { cash: "Cash", tickets: "Free tickets" } as const;

function email(to: string[], replyTo: string[], subject: string, blocks: Block[]): Email {
  return { to, replyTo, subject, ...render(blocks) };
}

export function signupEmails(signup: PartnerSignup | CallerSignup, staff: string[]): { staff: Email; signer: Email } {
  if (signup.audience === "partners") {
    const { person } = signup;
    return {
      signer: email([person.email], staff, `Your gala code: ${signup.code}`, [
        `Hi ${person.firstName},`,
        `Your code is ${signup.code}. Friends save $${PARTNER.discount.amount} on each ticket or package when they enter it at checkout.`,
        "Share this link with it:",
        { href: signup.link },
        rewardLine(signup.reward),
        "Questions? Reply to this email.",
        "One House Project",
      ]),
      staff: email(
        staff,
        [person.email],
        `Partner signup: ${person.firstName} ${person.lastName} (${signup.code}, ${rewardName[signup.reward].toLowerCase()})`,
        [
          "A community partner signed up for the New Year's Eve Gala. Their code is live in Givebutter.",
          {
            lines: [
              `Name: ${person.firstName} ${person.lastName}`,
              `Email: ${person.email}`,
              `Mobile: ${phone(person.phone)}`,
              `Business or group: ${person.business || "none given"}`,
              `Reward: ${rewardName[signup.reward]}`,
              `Code: ${signup.code}`,
              `Share link: ${signup.link}`,
            ],
          },
          "Reply to this email to reach them.",
        ],
      ),
    };
  }
  const { person } = signup;
  return {
    signer: email([person.email], staff, "Welcome to the gala phone team", [
      `Hi ${person.firstName},`,
      `Thanks for joining the New Year's Eve Gala phone team. ${PHONE_TEAM.followUp}`,
      "Your personal link:",
      { href: signup.link },
      "Text it to the people you call. Tickets bought through it count as your sales.",
      "Questions? Reply to this email.",
      "One House Project",
    ]),
    staff: email(staff, [person.email], `Phone team signup: ${person.firstName}`, [
      `Someone asked to join the New Year's Eve Gala phone team. The page told them: "${PHONE_TEAM.followUp}"`,
      {
        lines: [
          `Name: ${person.firstName}`,
          `Email: ${person.email}`,
          `Mobile: ${phone(person.phone)}`,
          `Tracking link: ${signup.link}`,
        ],
      },
      "Reply to this email to reach them.",
    ]),
  };
}
