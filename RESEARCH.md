# CIN / LLPIN format research

## CIN structure

The Ministry of Corporate Affairs' Corporate Data Management metadata describes CIN as a unique 21-character alphanumeric identifier with these fields:

| Positions | Length | Meaning |
|---|---:|---|
| 1 | 1 | Listing status: `L` listed, `U` unlisted |
| 2–6 | 5 | Industry / NIC code |
| 7–8 | 2 | State / UT code |
| 9–12 | 4 | Incorporation year |
| 13–15 | 3 | Company type / ownership code |
| 16–21 | 6 | ROC registration number |

The Ministry of Statistics and Programme Implementation's ASI Instruction Manual 2023–24 also documents this structure and lists the common ownership codes `GOI`, `SGC`, `PLC`, `PTC`, `FLC`, and `FTC`.

## Type-code mapping used

| Code | Display label |
|---|---|
| PLC | Public limited company |
| PTC | Private limited company |
| OPC | One Person Company |
| GOI | Union Government company |
| SGC | State Government company |
| FLC | Foreign public limited company incorporated in India |
| FTC | Foreign private limited company incorporated in India |
| ULL | Unlimited liability public company |
| ULT | Unlimited liability private company |
| GAP | Guarantee and association company (public) |
| GAT | Guarantee and association company (private) |
| NPL | Section 8 / not-for-profit company |

The mapping is a practical decoder, not a complete official legal classification catalogue. A code should be confirmed against the relevant MCA master data if legal reliance is required.

## State-code mapping

The app includes state and UT codes documented in the MCA/MoSPI material and a small number of legacy aliases (for example `OR` for Odisha and `TG` for Telangana). Older records may carry historical abbreviations. State-code validation therefore checks a maintained known-code list, not the validity or current jurisdiction of a company record.

## LLPIN

MCA's LLP Form 4 instruction kit refers to a valid and approved LLPIN and describes its use to prefill LLP information. The public MCA material consulted here did not provide a comprehensive normative syntax specification. The application uses the commonly documented presentation `AAA-1234` (three letters, hyphen, four digits), and accepts the compact seven-character equivalent as a convenience. This syntax check is not proof that an LLPIN has been allotted.

An LLPIN does not embed the LLP's state, incorporation year, listing status, or legal type. These details require an MCA record lookup.

## Validation boundaries

A successful result means only that the string matches the application's documented structural rules and known code tables. It does not establish:

- that the identifier was actually issued by MCA;
- that the entity exists in the current registry;
- that the entity is active, compliant, or in good standing;
- that a company remains listed today;
- that the industry code corresponds to the company's actual business today.

For authoritative verification, search the relevant company or LLP on the MCA portal.

## Sources consulted

1. MCA Corporate Data Management metadata, CIN field description: https://www.mcacdm.nic.in/docs/metadata.pdf
2. Ministry of Statistics and Programme Implementation, Annual Survey of Industries Instruction Manual 2023–24, CIN structure and ownership codes: https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf
3. MCA Instruction Kit for LLP Form No. 4: https://www.mca.gov.in/content/dam/mca/mca-forms-instruction-kit/Form-No.-4_help%20kit_clean%20copy.pdf
4. MCA Find CIN portal: https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html
5. MCA Corporate Data Management metadata, company class and listing status fields: https://www.mcacdm.nic.in/docs/metadata.pdf
