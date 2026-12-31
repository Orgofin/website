# Payroll Rules Behind the Calculator

> **Purpose:** The rules `/payroll-calculator` uses, where each came from, and how sure we are of it.
> **Applies to:** anyone changing [`src/lib/payroll/calculate.ts`](../../src/lib/payroll/calculate.ts), and the accountant who reviews it.

---

## Responsibilities

Owns the evidence for every number in `RULES`. The page owns the explanation shown to visitors. Change all three together, and move `RULES.asOf`.

## The rules, as read on 2026-12-31

"Official" means a government page or the Act. "Second-hand" means law, accounting or payroll firms agree, but the official copy could not be opened.

| Rule                                 | Value used                       | Evidence                                                                                                  |
| ------------------------------------ | -------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Wages are at least half of total pay | `max(basic, total ÷ 2)`          | Official: Code on Social Security s.2(88), in force 2025-11-21 (labour ministry FAQ)                      |
| PF ceiling                           | ₹25,000 from 2026-09-17          | Official: government release of 2026-09-16, seen in search results. Notification S.O. 5109(E) second-hand |
| PF rates                             | 12% + 12%                        | Second-hand, unanimous                                                                                    |
| Pension share                        | 8.33% of wages up to the ceiling | Second-hand. ₹2,082.50 at the ceiling; shown as ₹2,083                                                    |
| ESI rates                            | 0.75% + 3.25%                    | Official: [esic.gov.in](https://esic.gov.in/contribution)                                                 |
| ESI ceiling                          | ₹21,000 (₹25,000 disability)     | Second-hand, S.O. 6339(E), 2026-11-20                                                                     |
| ESI rounding                         | Up to the next rupee, each share | Second-hand, one source                                                                                   |
| Gratuity sum                         | 15 ÷ 26 of last wages, per year  | Official: s.53(2)                                                                                         |
| Part years                           | Over six months counts as one    | Official: s.53(2)                                                                                         |
| Minimum service                      | 5 years; 1 on a fixed term       | Official: s.53(1) and ministry handbook                                                                   |
| Gratuity maximum                     | ₹20 lakh                         | Second-hand, quoting the ministry FAQ. No new notification under the Code was found                       |

## Questions for the accountant

1. Does the 50% test apply to **PF** wages in the same way as to ESI and gratuity? No source gave a start date for PF.
2. The Act may count a special allowance as wages in full; the ministry FAQ adds back only the excess over half. The calculator follows the FAQ.
3. Should the company's own PF share count in total pay for the 50% test? It is left out, and the page says so.
4. Is a PF contribution rounded to the nearest rupee, and the pension share of ₹2,082.50 up to ₹2,083?
5. Does a fixed-term employee's part year round the same way? The Act says "pro rata" without defining it.
6. Does a 10% PF rate still exist for some companies? The calculator offers only 12%.

## Design Decisions

- **One salary, three answers.** Separate calculators would ask for the same salary three times, on a site that says "tell your company once".
- **The reason is under every figure.** It is the product's promise, working, before the product exists.
- **Nothing is sent or stored.** The sums run in the browser, so there is nothing to add to the privacy inventory.
- **Income tax, professional tax and labour welfare fund are left out.** The first needs a full year's picture; the others differ by state and change often.

## Current Status

Built 2026-12-31. **Not yet checked by an accountant** ([`founder-inputs.md`](../launch/founder-inputs.md) A11).

## Future Improvements

- PF administration and insurance charges, once their minimums are confirmed. Sources disagree (₹500 or none).

## TODO

- [ ] **Founder:** have an accountant answer the six questions above before this page goes to `main`.
- [ ] **Engineering:** re-read the rules every April and October, and whenever a ceiling changes.

## References

- [Code on Social Security, 2020](https://www.indiacode.nic.in/bitstream/123456789/16823/1/aA2020-36.pdf)
- [Government release on the PF ceiling](https://www.labour.gov.in/static/uploads/2026/09/4f607a88c5342aeb980c6b999997caab.pdf)
- [Labour ministry FAQ](https://www.labour.gov.in/static/uploads/2026/03/a4ccf4c6d97c4f1f36a6d83f8c64213d.pdf)
- [BDO on the PF ceiling](https://www.bdo.in/en-gb/insights/alerts-updates/alert-new-epf-ceiling-hiked)
- [SGCMS on the ESI ceiling](https://www.sgcms.com/regulatory-updates/esic-wage-ceiling-and-exempted-employee-re-notified-under-the-social-security-code/)
- [CA Saurabh Khatri on gratuity](https://casaurabhkhatri.com/analysis/gratuity-new-labour-codes-calculation-fixed-term-employees/)

## Related Documents

- [`copy.md`](./copy.md)
- [`../../.claude/knowledge/hrms.md`](../../.claude/knowledge/hrms.md)

---

**Last Updated:** 2026-12-31
**Owner:** Orgofin Product (TODO: assign a DRI)
