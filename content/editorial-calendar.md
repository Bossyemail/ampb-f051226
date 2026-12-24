# Field Notes Editorial Calendar
## Revised: November 2026 — March 2027

**Last updated:** 2026-11-12 (deployed "Would You Want Their Calendar?" — `dpl_5CpY1FN9jrcGpLds4E4wFSczZFr5`, scheduled for March 16, 2027, 9:00 AM EDT — companion essay series complete)
**Maintained by:** Aylen Montenegro
**Editorial timezone:** America/New_York — EST (UTC−5) from Nov 1, 2026 through Mar 7, 2027
**Proposed cadence:** Tuesday and Friday, 9:00 AM EST = `T14:00:00.000Z` UTC
**TC practical guides:** Monday, 9:00 AM EST (parallel cadence, not part of the 24-essay series)

Planning tool only. Does not activate publishing, change draft status, or authorize deployment.

---

## Production deployment verification

**Verified:** 2026-11-10

| Check | Result |
|---|---|
| Production deployment | `dpl_5CpY1FN9jrcGpLds4E4wFSczZFr5` — deployed Nov 12, 2026, Status: Ready |
| Production alias | `aylenmontenegro.com` and `ambrand.vercel.app` |
| Feb 16 article (`the-condo-association-doesnt-know-your-closing-date`) | **404** (correct — `scheduledAt: 2027-02-16T14:00:00.000Z` is in the future) |
| Feb 16 article cover image | **200** (correct — `/images/the-condo-association-doesnt-know-your-closing-date.jpg`) |
| Feb 16 article in sitemap | **Absent** (correct) |
| Feb 12 article (`the-price-of-knowing-how-to-fix-everything`) | **404** (correct — still gated) |
| Feb 9 article (`homeownership-is-not-for-everyone`) | **404** (correct — still gated) |
| Feb 5 article (`the-strange-economics-of-getting-to-closing`) | **404** (correct — still gated) |
| Feb 2 article (`the-inspection-period-is-shorter-than-everyone-thinks`) | **404** (correct — still gated) |
| Jan 29 article (`commitment-leaves-evidence-interest-makes-promises`) | **404** (correct — still gated) |
| Live articles | **200** for all currently eligible articles (verified) |
| Gated articles | **404** for all future-scheduled articles (verified) |
| `/tc-resources` redirect | **308 → /field-notes** (permanent redirect confirmed) |
| `/tc-resources/:slug` redirect | **308 → /field-notes/:slug** (permanent redirect confirmed) |
| Draft `what-a-tc-actually-does` | **404** (correct — `draft: true`) |
| Unwritten planned articles | **404** (correct — no files exist) |
| Scheduling gate | Confirmed active. `scheduledAt` UTC comparison enforced in production. |

**Previous deployment:** `dpl_CRVkWoQaCsX8ZBup6Aj3YhruZ3yq` — deployed Nov 12, 2026 (superseded).

---

## Inventory reconciliation

### What is separate and what is planned

| Category | Count | Status |
|---|---|---|
| Confirmed existing articles (pre-series) | 11 | Published. Not part of the planned 24-essay series. |
| TC practical guides (Monday cadence) | 8 | Separate parallel stream. Not counted against essay slots. |
| Planned 24-essay series | 24 | Independent track. 16 titles confirmed and scheduled. 8 TBD. |
| Practical Guides (Tue/Fri cadence) | 8 | Interleaved with essay series. 2 scheduled. 6 need writing. |
| Separate TC draft | 1 | `layout-test.md` — not part of either series. Needs editorial classification. |
| Companion essays (standalone, unscheduled) | 4 | Spun out of "I'm Not Trying to Look Rich". 1 manuscript complete; 3 titles only. No dates assigned. |
| **Total planned articles** | **56** | 11 existing + 8 TC guides + 24 essays + 8 PGs + 1 TC draft + 4 companion essays |

No article is counted in more than one category.

---

### Confirmed existing articles (not part of planned essay series)

| Title | Slug | Date | Status |
|---|---|---|---|
| The Most Expensive Client Is Sometimes the One You're Afraid to Lose | the-most-expensive-client | Oct 19, 2026 | Published — editorial revision + deck update deployed Nov 11, 2026 (`dpl_HvhGhrGUytGh7gZzBGKGJ176P7xk`) |
| Hiring an Assistant Doesn't Automatically Give You Your Time Back | hiring-an-assistant | Oct 19, 2026 | Published — editorial revision deployed Nov 11, 2026 (`dpl_7w85wYD9UXGceeWsbbLc4B6rpbiu`) |
| Twenty Years of Experience Doesn't Mean Twenty Years of Learning | twenty-years-of-experience | Oct 19, 2026 | Published — editorial revision deployed Nov 11, 2026 (`dpl_H5rrjXEkGYLMy3t2Ke4rNTVr54kM`) |
| "We're Looking Good" Is Not a Status Update | were-looking-good-is-not-a-status-update | Oct 19, 2026 | Published — editorial revision deployed Nov 11, 2026 (`dpl_42pTs25eTxdwdHK4XWSA3Lc6qszE`) |
| What 3,000 Closings Changed About How I See Real Estate Sales | what-3000-closings-taught-me | Oct 21, 2026 | Published — editorial revision deployed Nov 11, 2026 (`dpl_8ETFsUbn1LnfGoSRuaCYjsa1c1Ck`) |
| What the Agent With the Ugly Instagram Has That You Don't | agent-with-the-ugly-instagram | Oct 23, 2026 | Published — editorial revision + archiveDescription update deployed Nov 11, 2026 (`dpl_8ETFsUbn1LnfGoSRuaCYjsa1c1Ck`) |
| The Brutal Math of This Business | the-brutal-math-of-this-business | Oct 26, 2026 | Published — editorial revision deployed Nov 11, 2026 (`dpl_3dEh7oTUacBTeue2TwbsE2DQ7K6A`) |
| Resources Won't Make You Resourceful (was: Do What You Can, With What You Have) | do-what-you-can-with-what-you-have | Oct 28, 2026 | Published — editorial revision + title update deployed Nov 11, 2026 (`dpl_9RqsDmvb3cbHqcQwR6MnWpCycxWX`) |
| When Talking Shop Can Destroy the Shop | when-talking-shop-can-destroy-the-shop | Oct 30, 2026 | Published — editorial revision + pull quote + archiveDescription update deployed Nov 12, 2026 (`dpl_6XmQGyBow3igpWThQLih9RZ81PqB`) |
| I'm Not Trying to Look Rich (was: Off Brand and Controversial: Because I Owe You Some Context) | off-brand-because-i-owe-you-some-context | Nov 2, 2026 | Published — editorial revision + title + deck + SEO description update deployed Nov 12, 2026 (`dpl_5zbRtxFbuvm99vyA3sqyG2J5Gqor`) |
| America's Two Housing Markets: The Stretch vs. The Shrug | americas-two-housing-markets | Nov 4, 2026 · 9 AM EST | Published |

---

### TC Practical Guides — Monday cadence (parallel stream, not part of 24-essay series)

These articles publish on Mondays at 9 AM EST alongside the main Tue/Fri editorial series.

| Title | Slug | Date | Status |
|---|---|---|---|
| What Does a Transaction Coordinator Actually Do From Contract to Closing? | what-does-a-transaction-coordinator-do | Nov 7, 2026 | Published |
| How Much Does a Transaction Coordinator Cost in Florida? | how-much-does-a-transaction-coordinator-cost-in-florida | Nov 8, 2026 | Published |
| Transaction Coordinator in Miami: What South Florida Agents Should Expect | transaction-coordinator-in-miami | Nov 8, 2026 | Published |
| Florida FAR/BAR AS IS Contract Deadlines: What Agents Need to Track | florida-far-bar-as-is-contract-deadlines | Nov 16, 2026 · 9 AM EST | Scheduled and approved |
| Florida Condo Rider Explained: Documents, Deadlines and Buyer Rights | florida-condo-rider-explained | Nov 23, 2026 · 9 AM EST | Scheduled and approved |
| Transaction Coordinator vs. Real Estate Assistant: Which Do You Need? | transaction-coordinator-vs-real-estate-assistant | Nov 30, 2026 · 9 AM EST | Scheduled and approved |
| When Should a Real Estate Agent Hire a Transaction Coordinator? | when-should-a-real-estate-agent-hire-a-transaction-coordinator | Dec 7, 2026 · 9 AM EST | Scheduled and approved |
| Transaction Coordination for Luxury Real Estate in South Florida | luxury-real-estate-transaction-coordination-south-florida | Dec 14, 2026 · 9 AM EST | Scheduled and approved |

---

### Confirmed essay titles (positions within the 24-essay series)

| Position | Title | Slug | Status |
|---|---|---|---|
| Essay #1 | Then Everybody Disappeared | the-contract-is-signed-now-everybody-disappears | Scheduled and approved |
| Essay #2 | The Starter Home That Stopped Being Affordable | the-starter-home-that-stopped-being-affordable | Scheduled and approved |
| Essay #3 | We Are Agents, but Also a Media Company. Apparently. | we-are-agents-but-also-a-media-company | Scheduled and approved |
| Essay #4 | The Office Is Closed. The Inbox Didn't Get the Memo. | the-office-is-closed-the-inbox-didnt-get-the-memo | Scheduled and approved |
| Essay #5 | We've Never Been Easier to Reach or Harder to Understand | weve-never-been-easier-to-reach-or-harder-to-understand | Scheduled and approved |
| Essay #6 | I Don't Want a New Life. I Want Access to More Than One. | i-dont-want-a-new-life-i-want-access-to-more-than-one | Scheduled and approved |
| Essay #7 | When Did Everything Become a Subscription? | when-did-everything-become-a-subscription | Scheduled and approved |
| Essay #8 | The Customer Is Always Right. Until They Need Customer Service. | the-customer-is-always-right-until-they-need-customer-service | Scheduled and approved |
| Essay #9 | I Came Here to Learn. Why Is Everyone Selling Me Something? | i-came-here-to-learn-why-is-everyone-selling-me-something | Scheduled and approved |
| Essay #10 | The People Who Still Give a Damn | the-people-who-still-give-a-damn | Scheduled and approved |
| Essay #11 | We Have More Experts Than Ever. Why Is Everyone So Confused? | we-have-more-experts-than-ever-why-is-everyone-so-confused | Scheduled and approved |
| Essay #12 | Why Closings Get Delayed Long Before Anyone Notices | why-closings-get-delayed-long-before-anyone-notices | Scheduled and approved |
| Essay #13 | What Is a System, Anyway? | what-is-a-system-anyway | Scheduled and approved |
| Essay #14 | The Cost of Being Available to Everyone | the-cost-of-being-available-to-everyone | Scheduled and approved |
| Essay #15 | The Difference Between Being Right and Getting Results | the-difference-between-being-right-and-getting-results | Scheduled and approved |
| Essay #16 | The Art of Making Someone Feel Taken Care Of | the-art-of-making-someone-feel-taken-care-of | Scheduled and approved |
| Essay #17 | The Age When You Stop Being Impressed by Certain Things | the-age-when-you-stop-being-impressed-by-certain-things | Scheduled and approved |
| Essay #18 | Commitment Leaves Evidence. Interest Makes Promises. | commitment-leaves-evidence-interest-makes-promises | Scheduled and approved |
| Essay #19 | The Strange Economics of Getting to Closing | the-strange-economics-of-getting-to-closing | Scheduled and approved |
| Idea bank | The Transaction Doesn't Care Whose Job You Think It Is. | the-transaction-doesnt-care-whose-job-you-think-it-is | **Unwritten idea** — superseded as Feb 5 placeholder per editorial decision Nov 10, 2026. Retained for future consideration. No date assigned. |
| Essay #20 | Homeownership Is Not for Everyone | homeownership-is-not-for-everyone | Scheduled and approved |
| Essay #21 | The Price of Knowing How to Fix Everything | the-price-of-knowing-how-to-fix-everything | Scheduled and approved |
| Essay #24 | *Title TBD — topic: the professionals who make the industry worth staying in* | TBD | Planned — topic confirmed, title and manuscript needed |
| Essays #22–#23 | *Titles TBD* | TBD | Planned |

---

### Practical Guides (Tue/Fri cadence) — all 8 titles

| # | Title | Status | Slug | Assigned date |
|---|---|---|---|---|
| PG-01 | The Real Cost of Managing Your Own Transactions | Published | real-cost-managing-your-own-transactions | Nov 6, 2026 |
| PG-02 | What Happens After the Contract Is Signed? | Scheduled and approved | what-happens-after-the-contract-is-signed | Nov 17, 2026 |
| PG-03 | Silence Is Where Real Estate Deals Start Falling Apart | Needs writing | silence-real-estate-deals-start-falling-apart | Dec 1, 2026 |
| PG-04 | Seven Warning Signs a Closing Is Going Sideways | **Superseded** — Feb 2 slot reassigned to "The Inspection Period Is Shorter Than Everyone Thinks" per editorial decision Nov 10, 2026. Retained as an unwritten idea for future review. No active date assigned. | seven-warning-signs-closing-going-sideways | ~~Feb 2, 2027~~ |
| PG-05 | Why Closings Get Delayed Long Before Anyone Notices | Scheduled and approved (Jan 8) | why-closings-get-delayed-long-before-anyone-notices | Jan 8, 2027 |
| PG-06 | When Does Hiring a Transaction Coordinator Actually Make Sense? | **Superseded** — Feb 16 slot reassigned to "The Condo Association Doesn't Know Your Closing Date" per editorial decision Nov 11, 2026. Retained as an unwritten idea in the idea bank. No active date assigned. | when-does-hiring-a-tc-make-sense | ~~Feb 16, 2027~~ |
| PG-07 | ~~Your Transaction Coordinator Should Be Doing More Than Checking Boxes~~ | **Superseded** — Jan 19 slot reassigned to Essay #15 per editorial decision Nov 10, 2026. No active date assigned. | ~~your-tc-should-do-more-than-check-boxes~~ | ~~Jan 19, 2027~~ |
| PG-08 | The Small Contract Mistakes That Become Expensive Problems | Needs writing | small-contract-mistakes-expensive-problems | Dec 11, 2026 |

---

### TC draft (separate — not part of either series)

| File | Slug | Status | Required before scheduling |
|---|---|---|---|
| `layout-test.md` | what-a-tc-actually-does | Incomplete draft | File rename, frontmatter completion, editorial classification, publish approval. `publishedAt: "2026-10-15"` is past — do not flip `draft: false` until ready. |

---

## Scheduling calculation

### How the end date was derived

Series begins: **Nov 10, 2026 (Tue)** — first Tue/Fri slot after the existing articles.
Series length: 24 essays + 8 PGs = 32 publication slots on Tue/Fri cadence.

**Holidays skipped (editorial decision — confirmed):**
- Nov 27, 2026 (Friday after Thanksgiving) — Essay #5 slot skipped
- Dec 25, 2026 (Christmas Day) — Essay #10 slot skipped
- Jan 1, 2027 (New Year's Day) — Essay #11 slot skipped

Each skipped slot adds one Tue/Fri step to the series end date.

**PG-06 moved (editorial decision — confirmed):**
PG-06 ("When Does Hiring a TC Make Sense?") removed from Dec 18 and reassigned to Feb 16.
Dec 18 now carries Essay #8.

**PG-07 superseded (editorial decision — Nov 10, 2026):**
The Jan 19, 2027 Tue slot was originally designated for PG-07 ("Your TC Should Be Doing More Than Checking Boxes"). This slot is now occupied by the approved essay "The Difference Between Being Right and Getting Results" (Essay #15). PG-07 has no active publication date and is not to be rescheduled automatically.

**Result:** Essay #24 (final essay) lands on **Friday, March 5, 2027**.

### December PG distribution

December 2026 carries PG-03 (Dec 1) and PG-08 (Dec 11) — two PGs with three essay slots
between them. PG-06 has been moved to February 16. The December density concern is resolved.

---

## Complete chronological calendar

### Confirmed — Existing articles (do not change dates)

| Date | Day | Title | Status | Slug |
|---|---|---|---|---|
| Oct 19, 2026 · 9 AM ET | Mon | The Most Expensive Client Is Sometimes the One You're Afraid to Lose | Published | the-most-expensive-client |
| Oct 19, 2026 · 9 AM ET | Mon | Hiring an Assistant Doesn't Automatically Give You Your Time Back | Published | hiring-an-assistant |
| Oct 19, 2026 · 9 AM ET | Mon | Twenty Years of Experience Doesn't Mean Twenty Years of Learning | Published | twenty-years-of-experience |
| Oct 19, 2026 · 9 AM ET | Mon | "We're Looking Good" Is Not a Status Update | Published | were-looking-good-is-not-a-status-update |
| Oct 21, 2026 · 9 AM ET | Wed | What 3,000 Closings Changed About How I See Real Estate Sales | Published — editorial revision deployed Nov 11, 2026 (`dpl_8ETFsUbn1LnfGoSRuaCYjsa1c1Ck`) | what-3000-closings-taught-me |
| Oct 23, 2026 · 9 AM ET | Fri | What the Agent With the Ugly Instagram Has That You Don't | Published — editorial revision + archiveDescription update deployed Nov 11, 2026 (`dpl_8ETFsUbn1LnfGoSRuaCYjsa1c1Ck`) | agent-with-the-ugly-instagram |
| Oct 26, 2026 · 9 AM ET | Mon | The Brutal Math of This Business | Published — editorial revision deployed Nov 11, 2026 (`dpl_3dEh7oTUacBTeue2TwbsE2DQ7K6A`) | the-brutal-math-of-this-business |
| Oct 28, 2026 · 9 AM ET | Wed | Resources Won't Make You Resourceful (was: Do What You Can, With What You Have) | Published — editorial revision + title update deployed Nov 11, 2026 (`dpl_9RqsDmvb3cbHqcQwR6MnWpCycxWX`) | do-what-you-can-with-what-you-have |
| Oct 30, 2026 · 9 AM ET | Fri | When Talking Shop Can Destroy the Shop | Published — editorial revision + pull quote + archiveDescription update deployed Nov 12, 2026 (`dpl_6XmQGyBow3igpWThQLih9RZ81PqB`) | when-talking-shop-can-destroy-the-shop |
| Nov 2, 2026 · 9 AM EST | Mon | I'm Not Trying to Look Rich (was: Off Brand and Controversial: Because I Owe You Some Context) | Published — editorial revision + title + deck + SEO description update deployed Nov 12, 2026 (`dpl_5zbRtxFbuvm99vyA3sqyG2J5Gqor`) | off-brand-because-i-owe-you-some-context |
| **Nov 4, 2026 · 9 AM EST** | **Wed** | **America's Two Housing Markets: The Stretch vs. The Shrug** | **Published** | **americas-two-housing-markets** |

---

### TC Practical Guides — Monday cadence

| Date | Day | Title | Status | Slug |
|---|---|---|---|---|
| Nov 6, 2026 · 9 AM EST | Fri | The Real Cost of Managing Your Own Transactions | Published | real-cost-managing-your-own-transactions |
| Nov 7, 2026 | Sat | What Does a Transaction Coordinator Actually Do From Contract to Closing? | Published | what-does-a-transaction-coordinator-do |
| Nov 8, 2026 | Sun | How Much Does a Transaction Coordinator Cost in Florida? | Published | how-much-does-a-transaction-coordinator-cost-in-florida |
| Nov 8, 2026 | Sun | Transaction Coordinator in Miami: What South Florida Agents Should Expect | Published | transaction-coordinator-in-miami |
| **Nov 16, 2026 · 9 AM EST** | **Mon** | **Florida FAR/BAR AS IS Contract Deadlines: What Agents Need to Track** | **Scheduled and approved** | **florida-far-bar-as-is-contract-deadlines** |
| **Nov 23, 2026 · 9 AM EST** | **Mon** | **Florida Condo Rider Explained: Documents, Deadlines and Buyer Rights** | **Scheduled and approved** | **florida-condo-rider-explained** |
| **Nov 30, 2026 · 9 AM EST** | **Mon** | **Transaction Coordinator vs. Real Estate Assistant: Which Do You Need?** | **Scheduled and approved** | **transaction-coordinator-vs-real-estate-assistant** |
| **Dec 7, 2026 · 9 AM EST** | **Mon** | **When Should a Real Estate Agent Hire a Transaction Coordinator?** | **Scheduled and approved** | **when-should-a-real-estate-agent-hire-a-transaction-coordinator** |
| **Dec 14, 2026 · 9 AM EST** | **Mon** | **Transaction Coordination for Luxury Real Estate in South Florida** | **Scheduled and approved** | **luxury-real-estate-transaction-coordination-south-florida** |

---

### Editorial Series and Practical Guides — Tue/Fri cadence
#### All times: 9:00 AM EST = 14:00 UTC

> **Essay position numbers** (#1–#24) refer to order within the planned 24-essay series only,
> not to overall publication order. The 11 existing articles above are not counted.

#### Status key
- **Published** — live in production
- **Scheduled and approved** — `draft: false`, `scheduledAt` set, deployment confirmed
- **Needs writing** — date assigned, manuscript not yet written
- **Planned** — date assigned, title confirmed, manuscript not yet written

| Date | Day | # | Title | Track | Status | Slug | Notes |
|---|---|---|---|---|---|---|---|
| **Nov 10, 2026** | Tue | Essay #1 | Then Everybody Disappeared | Essay series | **Scheduled and approved** | the-contract-is-signed-now-everybody-disappears | `scheduledAt: "2026-11-10T14:00:00.000Z"`. Section: Communication. Goes live 9 AM EST. Title revised Nov 11, 2026 (slug unchanged). |
| **Nov 13, 2026** | Fri | Essay #2 | The Starter Home That Stopped Being Affordable | Essay series | **Scheduled and approved** | the-starter-home-that-stopped-being-affordable | `scheduledAt: "2026-11-13T14:00:00.000Z"`. Section: Market. |
| **Nov 17, 2026** | Tue | PG-02 | What Happens After the Contract Is Signed? | Practical Guide | **Scheduled and approved** | what-happens-after-the-contract-is-signed | `scheduledAt: "2026-11-17T14:00:00.000Z"`. |
| **Nov 20, 2026** | Fri | Essay #3 | We Are Agents, but Also a Media Company. Apparently. | Essay series | **Scheduled and approved** | we-are-agents-but-also-a-media-company | `scheduledAt: "2026-11-20T14:00:00.000Z"`. Section: Marketing. |
| **Nov 24, 2026** | Tue | Essay #4 | The Office Is Closed. The Inbox Didn't Get the Memo. | Essay series | **Scheduled and approved** | the-office-is-closed-the-inbox-didnt-get-the-memo | `scheduledAt: "2026-11-24T14:00:00.000Z"`. Section: Mindset. |
| ~~Nov 27, 2026~~ | ~~Fri~~ | — | *(skipped — Friday after Thanksgiving)* | — | — | — | Holiday skip confirmed. |
| **Dec 1, 2026** | Tue | PG-03 | Silence Is Where Real Estate Deals Start Falling Apart | Practical Guide | **Needs writing** | silence-real-estate-deals-start-falling-apart | |
| **Dec 4, 2026** | Fri | Essay #5 | We've Never Been Easier to Reach or Harder to Understand | Essay series | **Scheduled and approved** | weve-never-been-easier-to-reach-or-harder-to-understand | `scheduledAt: "2026-12-04T14:00:00.000Z"`. Section: Communication. |
| **Dec 8, 2026** | Tue | Essay #6 | I Don't Want a New Life. I Want Access to More Than One. | Essay series | **Scheduled and approved** | i-dont-want-a-new-life-i-want-access-to-more-than-one | `scheduledAt: "2026-12-08T14:00:00.000Z"`. Section: Personal Essays. |
| **Dec 11, 2026** | Fri | PG-08 | The Small Contract Mistakes That Become Expensive Problems | Practical Guide | **Needs writing** | small-contract-mistakes-expensive-problems | |
| **Dec 15, 2026** | Tue | Essay #7 | When Did Everything Become a Subscription? | Essay series | **Scheduled and approved** | when-did-everything-become-a-subscription | `scheduledAt: "2026-12-15T14:00:00.000Z"`. Section: Consumer Culture. |
| **Dec 18, 2026** | Fri | Essay #8 | The Customer Is Always Right. Until They Need Customer Service. | Essay series | **Scheduled and approved** | the-customer-is-always-right-until-they-need-customer-service | `scheduledAt: "2026-12-18T14:00:00.000Z"`. Section: Business & Culture. |
| **Dec 22, 2026** | Tue | Essay #9 | I Came Here to Learn. Why Is Everyone Selling Me Something? | Essay series | **Scheduled and approved** | i-came-here-to-learn-why-is-everyone-selling-me-something | `scheduledAt: "2026-12-22T14:00:00.000Z"`. Section: Media & Culture. |
| ~~Dec 25, 2026~~ | ~~Fri~~ | — | *(skipped — Christmas Day)* | — | — | — | Holiday skip confirmed. |
| **Dec 29, 2026** | Tue | Essay #10 | The People Who Still Give a Damn | Essay series | **Scheduled and approved** | the-people-who-still-give-a-damn | `scheduledAt: "2026-12-29T14:00:00.000Z"`. Section: Real Estate & Work. |
| ~~Jan 1, 2027~~ | ~~Fri~~ | — | *(skipped — New Year's Day)* | — | — | — | Holiday skip confirmed. |
| **Jan 5, 2027** | Tue | Essay #11 | We Have More Experts Than Ever. Why Is Everyone So Confused? | Essay series | **Scheduled and approved** | we-have-more-experts-than-ever-why-is-everyone-so-confused | `scheduledAt: "2027-01-05T14:00:00.000Z"`. Section: Business & Culture. |
| **Jan 8, 2027** | Fri | PG-05 | Why Closings Get Delayed Long Before Anyone Notices | Practical Guide | **Scheduled and approved** | why-closings-get-delayed-long-before-anyone-notices | `scheduledAt: "2027-01-08T14:00:00.000Z"`. Section: Communication. |
| **Jan 12, 2027** | Tue | Essay #13 | What Is a System, Anyway? | Essay series | **Scheduled and approved** | what-is-a-system-anyway | `scheduledAt: "2027-01-12T14:00:00.000Z"`. Section: Mindset. |
| **Jan 15, 2027** | Fri | Essay #14 | The Cost of Being Available to Everyone | Essay series | **Scheduled and approved** | the-cost-of-being-available-to-everyone | `scheduledAt: "2027-01-15T14:00:00.000Z"`. Section: Mindset. |
| **Jan 19, 2027** | Tue | Essay #15 | The Difference Between Being Right and Getting Results | Essay series | **Scheduled and approved** | the-difference-between-being-right-and-getting-results | `scheduledAt: "2027-01-19T14:00:00.000Z"`. Section: Judgment. PG-07 superseded for this slot per editorial decision Nov 10, 2026. |
| **Jan 22, 2027** | Fri | Essay #16 | The Art of Making Someone Feel Taken Care Of | Essay series | **Scheduled and approved** | the-art-of-making-someone-feel-taken-care-of | `scheduledAt: "2027-01-22T14:00:00.000Z"`. Section: Clients. |
| **Jan 26, 2027** | Tue | Essay #17 | The Age When You Stop Being Impressed by Certain Things | Essay series | **Scheduled and approved** | the-age-when-you-stop-being-impressed-by-certain-things | `scheduledAt: "2027-01-26T14:00:00.000Z"`. Section: Perspective. |
| **Jan 29, 2027** | Fri | Essay #18 | Commitment Leaves Evidence. Interest Makes Promises. | Essay series | **Scheduled and approved** | commitment-leaves-evidence-interest-makes-promises | `scheduledAt: "2027-01-29T14:00:00.000Z"`. Section: Perspective. Deployed Nov 10, 2026. |
| **Feb 2, 2027** | Tue | — | The Inspection Period Is Shorter Than Everyone Thinks | Operations | **Scheduled and approved** | the-inspection-period-is-shorter-than-everyone-thinks | `scheduledAt: "2027-02-02T14:00:00.000Z"`. Section: Operations. PG-04 superseded for this slot per editorial decision Nov 10, 2026. Deployed Nov 10, 2026. |
| **Feb 5, 2027** | Fri | Essay #19 | The Strange Economics of Getting to Closing | Essay series | **Scheduled and approved** | the-strange-economics-of-getting-to-closing | `scheduledAt: "2027-02-05T14:00:00.000Z"`. Section: Judgment. CTA: Snarkletter. Former placeholder "The Transaction Doesn't Care Whose Job You Think It Is." moved to idea bank. Deployed Nov 10, 2026. |
| **Feb 9, 2027** | Tue | Essay #20 | Homeownership Is Not for Everyone | Essay series | **Scheduled and approved** | homeownership-is-not-for-everyone | `scheduledAt: "2027-02-09T14:00:00.000Z"`. Section: Judgment. CTA: Snarkletter. Deployed Nov 11, 2026. |
| **Feb 12, 2027** | Fri | Essay #21 | The Price of Knowing How to Fix Everything | Essay series | **Scheduled and approved** | the-price-of-knowing-how-to-fix-everything | `scheduledAt: "2027-02-12T14:00:00.000Z"`. Section: Judgment. CTA: Snarkletter. Deployed Nov 11, 2026. |
| **Feb 16, 2027** | Tue | — | The Condo Association Doesn't Know Your Closing Date | Operations | **Scheduled and approved** | the-condo-association-doesnt-know-your-closing-date | `scheduledAt: "2027-02-16T14:00:00.000Z"`. Section: Operations. CTA: TC Services. PG-06 superseded for this slot per editorial decision Nov 11, 2026. Deployed Nov 11, 2026. |
| **Feb 17, 2027** | Wed | — | To the Woman I'll Be on February 17 | Special Edition | **Scheduled and approved** | to-the-woman-ill-be-on-february-17 | `scheduledAt: "2027-02-17T14:00:00.000Z"`. Standalone special edition — does not displace PG-06 or Essay #20. Written Nov 3, 2026. |
| **Feb 19, 2027** | Fri | Essay #22 | *Title TBD* | Essay series | Planned | TBD | |
| **Feb 23, 2027** | Tue | Essay #23 | *Title TBD* | Essay series | Planned | TBD | |
| **Feb 26, 2027** | Fri | Essay #24 (candidate) | *Title TBD* | Essay series | Planned | TBD | |
| **Mar 2, 2027** | Tue | Essay #24 (candidate) | *Title TBD* | Essay series | Planned | TBD | |
| **Mar 5, 2027** | **Fri** | **Essay #24** | *Title TBD — topic: the professionals who make the industry worth staying in* | **Essay series** | **Planned** | TBD | **Final essay of the 24-essay series. Topic confirmed; title not yet provided.** |

---

### Special Edition — standalone (does not occupy an essay or PG slot)

| Date | Title | Status | Slug |
|---|---|---|---|
| Feb 17, 2027 · 9 AM EST | To the Woman I'll Be on February 17 | Scheduled and approved | to-the-woman-ill-be-on-february-17 |

---

### Separate TC draft — pending editorial decision

| Earliest available slot | Date | Title | Status | Slug |
|---|---|---|---|---|
| First available after series end | Mar 10, 2027+ (Tue) | What a Transaction Coordinator Actually Does (and What They Don't) | Incomplete draft | what-a-tc-actually-does |

Slot not yet assigned. Must resolve file rename, frontmatter, and editorial classification first.

---

### Companion essays — standalone, unscheduled drafts

Spun out of "I'm Not Trying to Look Rich" (Nov 2, 2026). These four essays develop topics deliberately removed from that article. No publication dates assigned. Each requires a slot assignment, `publishedAt`, `scheduledAt` and `draft: false` before deployment.

| Title | Slug | Status | File |
|---|---|---|---|
| You Probably Don't Need Seven Income Streams | you-probably-dont-need-seven-income-streams | **Deployed — scheduled for March 12, 2027, 9:00 AM EST. `draft: false`. `scheduledAt: "2027-03-12T14:00:00.000Z"`. Publication gate active — returns 404 until release time. Not yet publicly released. Deployment: `dpl_CRVkWoQaCsX8ZBup6Aj3YhruZ3yq`.** | `you-probably-dont-need-seven-income-streams.md` |
| Not Every Business Needs to Become an Empire | not-every-business-needs-to-become-an-empire | **Deployed — scheduled for March 9, 2027, 9:00 AM Eastern. `draft: false`. `scheduledAt: "2027-03-09T14:00:00.000Z"`. Scheduling gate active — returns 404 until release time. Not yet publicly released. Deployment: `dpl_EaRga9ThPXBzcuWpdVbkmYJycrGB`.** | `not-every-business-needs-to-become-an-empire.md` |
| Would You Want Their Calendar? | would-you-want-their-calendar | **Deployed — scheduled March 16, 2027, 9:00 AM EDT. `draft: false`. `scheduledAt: "2027-03-16T13:00:00.000Z"`. Publication gate active — returns 404 until release time. Not yet publicly released. Deployment: `dpl_5CpY1FN9jrcGpLds4E4wFSczZFr5`.** | `would-you-want-their-calendar.md` |
| I'd Rather Look Boring Than Be Financially Fragile | id-rather-look-boring-than-be-financially-fragile | **Deployed — scheduled March 19, 2027, 9:00 AM EDT. `draft: false`. `scheduledAt: "2027-03-19T13:00:00.000Z"`. Publication gate active — returns 404 until release time. Not yet publicly released. Deployment: `dpl_F1s866q41AFNuot48b6G8zCQpLZ8`.** | `id-rather-look-boring-than-be-financially-fragile.md` |

---

## Open editorial items

### Item 1 — PG-07 *(superseded)*

**Status:** Jan 19, 2027 slot reassigned to Essay #15 ("The Difference Between Being Right and Getting Results") per editorial decision November 10, 2026. PG-07 ("Your Transaction Coordinator Should Be Doing More Than Checking Boxes") has no active publication date. Do not reschedule automatically.

### Item 2 — PG-03, PG-04, PG-08 *(need writing)*

Three practical guides have assigned dates but no manuscripts:

| Guide | Date |
|---|---|
| PG-03: Silence Is Where Real Estate Deals Start Falling Apart | Dec 1, 2026 |
| PG-08: The Small Contract Mistakes That Become Expensive Problems | Dec 11, 2026 |
| PG-04: Seven Warning Signs a Closing Is Going Sideways | Feb 2, 2027 |

### Item 3 — Essays #22–#23 and #24 title needed

Essays #20 and #21 are now scheduled and approved. Essays #22–#24 have dates and positions but no titles or manuscripts. Essay #24 topic confirmed (professionals who make the industry worth staying in).

**Idea bank:** "The Transaction Doesn't Care Whose Job You Think It Is." — former Essay #19 placeholder, superseded Feb 5. Available for future assignment.

"When Does Hiring a Transaction Coordinator Actually Make Sense?" (PG-06) — former Feb 16 placeholder, superseded Nov 11, 2026. No manuscript. Available for future assignment.

### Item 4 — Companion essays (1 of 4 needs manuscript)

All four companion essays are deployed and scheduled. Series complete.

- "Not Every Business Needs to Become an Empire" — March 9, 2027 (EST)
- "You Probably Don't Need Seven Income Streams" — March 12, 2027 (EST)
- "Would You Want Their Calendar?" — March 16, 2027 (EDT)
- "I'd Rather Look Boring Than Be Financially Fragile" — March 19, 2027 (EDT)

None of these has a publication date or deployment authorization. Do not schedule or deploy any companion essay without an explicit editorial instruction per essay.

### Item 5 — TC draft (`layout-test.md`) editorial classification

File must be renamed to `what-a-tc-actually-does.md`, frontmatter completed, and an editorial section and publication date assigned. Do not flip `draft: false` until complete. `publishedAt: "2026-10-15"` is in the past — if `draft: false` were accidentally set, the article would go live immediately.

---

## Publishing workflow checklist

Before any article moves from Staged/Approved → Scheduled:
- [ ] Text approved by Aylen
- [ ] All frontmatter complete: title, slug, description, section, deck, archiveDescription, cta
- [ ] Hero image and archive image approved and file exists in `/public/images/`
- [ ] `publishedAt` set to actual publication date (replaces any placeholder value)
- [ ] `scheduledAt: "YYYY-MM-DDT14:00:00.000Z"` (9 AM EST) — must match `publishedAt` date
- [ ] `draft: true` → `draft: false` **only after** date and image are confirmed
- [ ] Pre-release: verify article returns HTTP 404 (production date gate active)
- [ ] This calendar updated: status set to "Scheduled and approved"
- [ ] At scheduled release time: verify article becomes accessible and appears in archive and sitemap

**Draft lifecycle — correct order:**
1. While unscheduled: `draft: true`, `publishedAt` = placeholder `"2099-12-31"`, no `scheduledAt`
2. When date assigned: update `publishedAt` and add `scheduledAt` — keep `draft: true`
3. Verify HTTP 404 in production (scheduling gate confirmed active)
4. Change `draft: true` → `draft: false` to activate scheduling gate
5. At release time: verify HTTP 200, archive presence, sitemap inclusion

**scheduledAt format:**
- 9 AM EST (Nov 1, 2026 – Mar 7, 2027): `YYYY-MM-DDT14:00:00.000Z`
- 9 AM EDT (Mar 14, 2027 onward): `YYYY-MM-DDT13:00:00.000Z`
