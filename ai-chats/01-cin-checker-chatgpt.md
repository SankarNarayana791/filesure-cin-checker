### ChatGPT

This is a take-home technical assignment for the FileSure CIN Checker position. It's a good opportunity to demonstrate your frontend development, logical thinking, research skills, and ability to use AI effectively.

I can help you build this project from scratch, including the code, UI, validation logic, deployment, GitHub repository preparation, and interview preparation.

#### What we need to build

**FileSure – CIN Checker**

**Project concept**  
Decode Indian company identifiers. Validate CINs and LLPINs instantly and understand what every character represents.

**Paste your CIN / LLPIN numbers**  
One identifier per line

```text
L17110MH1973PLC019786
AAA-1234
INVALID123
```

*Check identifiers →*

**Results**  
`L17110MH1973PLC019786` — Format valid

| Field | Decoded value |
| :--- | :--- |
| Type | Public company |
| Listing | Unlisted |
| State | Maharashtra |
| Incorporation year | 1973 |
| Registration | ROC Mumbai |

*Illustrative interface, not a live validation result.*

#### My recommended technology

| Component | Technology |
| :--- | :--- |
| Frontend | React + Vite |
| Styling | Tailwind CSS |
| Validation | JavaScript |
| Icons | Lucide |
| Hosting | Vercel |
| Repository | GitHub |

We should build this as a frontend application without requiring a paid API.

#### Important functionality
1. Validate the 21-character CIN structure.
2. Validate the LLPIN structure.
3. Identify public, private, government, and other company categories.
4. Decode state and incorporation year.
5. Identify listed versus unlisted companies.
6. Explain exactly why an identifier is invalid.
7. Handle empty input, duplicate entries, spaces, lowercase input and large lists.
8. Provide downloadable CSV results.

One important technical distinction: CIN/LLPIN format validation does not establish that a company actually exists in MCA records. Our interface should distinguish structural validity from official registration verification.

#### How we should approach the assessment
The biggest scoring opportunity is not simply making a working webpage. They allocate 35 points to AI steering.

We should:
- Research the official identifier formats.
- Ask AI to propose an architecture.
- Review its validation logic against official rules.
- Test edge cases instead of blindly accepting generated code.
- Document actual AI mistakes and corrections.
- Keep your genuine AI conversations for submission.

Also, the deadline is tonight, 29 December, at 11:59 PM IST, so we should prioritize a working deployed application and all mandatory submission materials.

#### Let's start
Have you already created any project files, or should we build everything from scratch?

I recommend starting from scratch with React + Vite and building the complete application step by step.

---

### User

everything from scratch

---

### ChatGPT

*Worked for 1m 8s*

Great. We'll build the FileSure CIN Checker completely from scratch, assuming you have no existing code. I'll guide you like a technical mentor, and we'll make decisions that you can explain confidently in the interview.

One thing to keep in mind: your deadline is tonight, so we'll prioritize a complete, working, publicly accessible submission rather than spending too much time on unnecessary features.

#### 1. Our project plan
1. **Research and validation logic** — Understand CIN and LLPIN structures, state codes, company types and invalid-input rules.
2. **Build the application** — Create a polished, responsive website with batch input, validation, decoded results and error explanations.
3. **Test the application** — Test valid examples, invalid characters, missing characters, duplicate numbers and large inputs.
4. **GitHub repository** — Upload the complete source code, README, research notes, test cases and genuine AI chat exports.
5. **Deploy the website** — Publish it using a free hosting service and test the public link.
6. **Interview preparation** — Prepare to demonstrate the application and explain your technical decisions naturally.

#### 2. Technical decisions
We'll use:

| Technology | Purpose |
| :--- | :--- |
| HTML | Website structure |
| CSS | Professional responsive design |
| JavaScript | CIN/LLPIN validation |
| GitHub | Public source repository |
| Vercel | Free website hosting |

I'm choosing plain HTML, CSS and JavaScript instead of React because this project doesn't need a complex framework. It will be easier to understand, test and deploy within your deadline.

#### 3. CIN research: the foundation
The CIN has exactly 21 characters.

**CIN structure**

| Segment | Position |
| :--- | :--- |
| `L` | 1 |
| `17110` | 2–6 |
| `MH` | 7–8 |
| `1973` | 9–12 |
| `PLC` | 13–15 |
| `019786` | 16–21 |

| Part | Meaning |
| :--- | :--- |
| `L` | Listed |
| `17110` | Industry code |
| `MH` | Maharashtra |
| `1973` | Incorporation year |
| `PLC` | Public limited company |
| `019786` | ROC registration number |

The MCA's own data dictionary confirms this six-part structure. *(mcacdm.nic.in+1)*

For LLPIN, we'll validate the `AAA-1234` pattern. Unlike a CIN, an LLPIN does not encode state, incorporation year or company type. *(mca.gov.in+1)*

Important: Our first version will perform structural validation and decoding, not claim to verify the actual existence or current legal status of a company in MCA records.

#### 4. Your starter project is ready
`filesure-cin-checker.zip` — Complete starter project · HTML, CSS, JavaScript (Created and syntax-checked)

**Included files**
- `index.html` – Website structure
- `styles.css` – Responsive design
- `app.js` – Validation and decoding logic
- `README.md` – Setup and deployment instructions
- `RESEARCH.md` – CIN/LLPIN research
- `TEST-CASES.md` – Testing checklist
- `ai-chats/` – Folder for your genuine AI chat exports

#### 5. First, run it on your laptop
You have a Windows laptop. Follow these steps:
1. Download the ZIP above.
2. Right-click it and select Extract All.
3. Open the extracted `filesure-cin-checker` folder.
4. Double-click `index.html`.
5. Your CIN Checker should open in Chrome. Click **Load sample** to test the application.

The current implementation includes:
- CIN and LLPIN format validation.
- State, year, listing and company-type decoding.
- Individual error explanations.
- Multiple identifiers in one batch.
- CSV export.
- Mobile-responsive layout.

I've checked the JavaScript syntax, but we still need to perform browser testing before calling it complete.

#### 6. Deployment and GitHub
I've also suggested connecting GitHub and Vercel so we can work on publishing your project. You will need to connect those services before I can work with your accounts.
- GitHub: Create or open your GitHub account.
- Vercel: Open Vercel.

#### 7. Mandatory submission items
Don't forget these three things:
- [ ] Genuine, unedited ChatGPT conversation exported as Markdown into `ai-chats/`.
- [ ] Public GitHub repository.
- [ ] Five-minute demonstration video with your camera and screen sharing.

Do not fabricate AI chat exports or a story about AI mistakes. We'll document actual decisions and corrections as we test.

#### Your first task
Have you opened the project on your laptop?
- Yes, the website opens successfully.
- I opened it, but there is an error.
- I haven't downloaded it yet.

---

### User

Continue

---

### ChatGPT

We'll complete this together, one step at a time. I want you to understand every important part so that you can confidently modify it during FileSure's live interview.

`filesure-cin-checker.zip`

---

### User

The CIN Checker opens successfully on my laptop. Let's test it and proceed to GitHub deployment.

---

### ChatGPT

*Worked for 1s*

Excellent! Since the website opens, let's move to quality testing and deployment. I've reviewed the source code and found a few things worth correcting before you submit it.

#### 1. Testing results
**9/9 automated tests passed — Node.js test suite**

| Test | Result |
| :--- | :--- |
| Valid listed CIN | Pass |
| Valid unlisted CIN | Pass |
| Lowercase CIN | Pass |
| Valid LLPIN | Pass |
| Compact LLPIN | Pass |
| Invalid CIN segments | Pass |
| Future incorporation year | Pass |
| Unknown state/type codes | Pass |
| Blank lines and line numbers | Pass |

I also corrected two validation problems:
- Removed an arbitrary minimum incorporation year.
- Removed an unsupported assumption that a six-digit ROC number cannot be `000000`.

I added CSV formula-injection protection and updated the research documentation using the official MoSPI and MCA references. *(mospi.gov.in+2)*

Download the updated project: Download updated FileSure CIN Checker

#### 2. Perform these manual tests in Chrome
Open the updated project and paste this:

```text
L17110MH1973PLC019786
AAA-1234
U72900KA2020PTC134567
X12345MH2020PTC123456
U1234MH2020PTC123456
U12345ZZ2020PTC123456
```

Expected outcome:
- 3 valid identifiers.
- 3 invalid identifiers.
- Correct explanations for invalid entries.
- State and incorporation year correctly decoded for valid CINs.

Also test:
- Empty input.
- Duplicate identifiers.
- 100 or more identifiers.
- CSV download.
- Mobile screen width.

#### 3. Create your GitHub repository
Recommended name: `filesure-cin-checker`

Follow these steps:
1. Download and extract the updated ZIP.
2. Sign in to GitHub.
3. Create a new repository named `filesure-cin-checker`.
4. Set it to Public.
5. Do not initialize it with a README; our project already contains one.

**Upload using Git**

Open PowerShell inside your extracted project folder. Run these commands individually:

```powershell
git init
git add .
git commit -m "Build FileSure CIN Checker"
git branch -M main
```

Connect your GitHub repository:

```powershell
git remote add origin https://github.com
