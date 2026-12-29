# Manual QA test cases

Paste these one per line and check the expected behaviour.

| Input | Expected result |
|---|---|
| `L17110MH1973PLC019786` | Structurally valid CIN; listed; Maharashtra; 1973; public limited |
| `U72900KA2020PTC134567` | Structurally valid CIN; unlisted; Karnataka; 2020; private limited |
| `AAA-1234` | Structurally valid LLPIN; no state/year/listing/type decoded |
| `AAA1234` | Accepted compact LLPIN; normalised to `AAA-1234` |
| `X12345MH2020PTC123456` | Invalid first character |
| `U1234MH2020PTC123456` | Invalid length and malformed industry segment |
| `U12345ZZ2020PTC123456` | Unknown state code |
| `U12345MH20ABPTC123456` | Malformed year segment |
| `U12345MH2020XYZ123456` | Unrecognised company type code |
| `U12345MH2020PTC000000` | Invalid zero ROC registration number |
| blank input | Helpful empty-input message; no results |
| 501 non-empty lines | Batch limit message; no partial processing |
| duplicate valid lines | Both lines appear independently in output |
| lowercase CIN | Accepted after uppercase normalisation |
| spaces around identifier | Trimmed before validation |

## Additional checks

- Resize viewport to 375px and verify input, actions, results and cards do not overflow horizontally.
- Export CSV and open it in a spreadsheet; verify commas/quotes are escaped and UTF-8 BOM is present.
- Verify error strings are rendered as text (HTML-escaped), not interpreted as markup.
- Confirm no network request is required to validate an identifier; the only remote assets are optional Google Fonts and links to MCA.
