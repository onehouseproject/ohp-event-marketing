import assert from "node:assert/strict";
import { test } from "node:test";
import { signupEmails } from "./emails.ts";

const staff = ["owner@example.org", "erin@example.org"];

const partner = {
  audience: "partners" as const,
  person: {
    firstName: "Sarah",
    lastName: "Lee",
    email: "sarah@example.com",
    phone: "+12565550100",
    business: "Lee's Bakery",
  },
  reward: "tickets" as const,
  code: "SARAH25",
  link: "https://events.onehouseproject.com/nye?utm_source=partner&utm_content=SARAH25",
};

test("a partner's own email gives them their code, their share link and the reward they chose", () => {
  const { signer } = signupEmails(partner, staff);
  assert.deepEqual(signer.to, ["sarah@example.com"]);
  assert.deepEqual(signer.replyTo, staff);
  assert.equal(signer.subject, "Your gala code: SARAH25");
  assert.match(signer.text, /Your code is SARAH25\. Friends save \$25 on each ticket or package/);
  assert.match(signer.text, /https:\/\/events\.onehouseproject\.com\/nye\?utm_source=partner&utm_content=SARAH25/);
  assert.match(
    signer.text,
    /3 sales earn General admission, 5 earn VIP, 10 earn two VIP tickets and 15 earn Stay & Play for Two/,
  );
});

test("a partner who picks cash is told $20 for every sale", () => {
  const { signer } = signupEmails({ ...partner, reward: "cash" }, staff);
  assert.match(signer.text, /Your reward: cash\. \$20 for every sale, starting with your first\./);
});

test("staff get every detail of a partner signup, and a reply goes straight to the partner", () => {
  const { staff: notice } = signupEmails(partner, staff);
  assert.deepEqual(notice.to, staff);
  assert.deepEqual(notice.replyTo, ["sarah@example.com"]);
  assert.equal(notice.subject, "Partner signup: Sarah Lee (SARAH25, free tickets)");
  for (const detail of ["Sarah Lee", "sarah@example.com", "(256) 555-0100", "Lee's Bakery", "Free tickets", "SARAH25", partner.link]) {
    assert.ok(notice.text.includes(detail), detail);
  }
});

const caller = {
  audience: "sales" as const,
  person: { firstName: "Jamie", email: "jamie@example.com", phone: "+12565550142" },
  link: "https://events.onehouseproject.com/nye?utm_source=phone-team&utm_content=jamie-7k2q",
};

test("a new caller's email says when Erin will text and gives them the link that credits their sales", () => {
  const { signer } = signupEmails(caller, staff);
  assert.deepEqual(signer.to, ["jamie@example.com"]);
  assert.deepEqual(signer.replyTo, staff);
  assert.equal(signer.subject, "Welcome to the gala phone team");
  assert.match(signer.text, /Erin Barnes will text you within 24 hours\./);
  assert.ok(signer.text.includes(caller.link));
});

test("staff get a caller's name, email, mobile and link, and a reply goes to the caller", () => {
  const { staff: notice } = signupEmails(caller, staff);
  assert.deepEqual(notice.to, staff);
  assert.deepEqual(notice.replyTo, ["jamie@example.com"]);
  assert.equal(notice.subject, "Phone team signup: Jamie");
  for (const detail of ["Jamie", "jamie@example.com", "(256) 555-0142", caller.link]) {
    assert.ok(notice.text.includes(detail), detail);
  }
});

test("whatever someone types shows as text in the HTML email, never as markup", () => {
  const sneaky = { ...partner, person: { ...partner.person, firstName: '<img src=x onerror="alert(1)">' } };
  const { signer, staff: notice } = signupEmails(sneaky, staff);
  for (const html of [signer.html, notice.html]) {
    assert.ok(!html.includes("<img"), "no raw tag");
    assert.ok(html.includes("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;"), "escaped");
  }
});
