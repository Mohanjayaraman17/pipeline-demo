# Pipeline Demo: PR → Approve → Merge → Test → Deploy

Indha chinna project vachu full flow ah practice pannalaam.
Server theva illa: deploy step ippo **demo mode** la irukku (message mattum print pannum).

## Project la enna irukku

```
pipeline-demo/
├── app.js                      ← app logic (add, greet)
├── server.js                   ← chinna web server
├── test/app.test.js            ← tests
├── package.json
└── .github/workflows/
    ├── ci.yml                  ← PR create pannumbodhu test
    └── deploy.yml              ← main la merge aanaa: test → deploy
```

Local la run panna:
```bash
npm test      # tests oodum
npm start     # http://localhost:3000 open pannunga
```

---

## STEP 1: GitHub la pudhu repo create pannunga

1. github.com → **New repository**
2. Name: `pipeline-demo`
3. **Public** select pannunga (Actions free + branch protection free ah kidaikkum)
4. README add pannaadhinga, empty ah create pannunga

## STEP 2: Code ah push pannunga

Indha folder kulla terminal open panni:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<UNGA-USERNAME>/pipeline-demo.git
git push -u origin main
```

GitHub la **Actions** tab open pannunga. "Test and Deploy" workflow oodi ✅ varum.

## STEP 3: Branch protection on pannunga (TL approval kandippa)

Repo → **Settings → Branches → Add branch protection rule** (or **Rulesets**)
- Branch name pattern: `main`
- ✅ Require a pull request before merging
- ✅ Require approvals → **1**
- ✅ Require status checks to pass → `test` select pannunga
- Save

Ippo yaarum `main` ku direct push panna mudiyaadhu.

> Approval demo ku innoru GitHub account venum (TL maari). Unga friend/colleague ah
> **Settings → Collaborators** la add pannunga. Neenga unga PR ah neengale approve panna mudiyaadhu.

## STEP 4: Developer maari oru change pannunga

```bash
git checkout -b feature/new-greeting
```

`app.js` la message maathunga:
```js
return `Vanakkam, ${name}! Welcome!`;
```

`test/app.test.js` la test um update pannunga:
```js
assert.strictEqual(greet('Ravi'), 'Vanakkam, Ravi! Welcome!');
```

Check panni push pannunga:
```bash
npm test
git add .
git commit -m "Update greeting message"
git push origin feature/new-greeting
```

## STEP 5: Pull Request create pannunga

1. GitHub repo open pannunga → **Compare & pull request**
2. base: `main` ← compare: `feature/new-greeting`
3. Title + description ezhudhunga
4. Reviewer: TL account ah add pannunga
5. **Create pull request**

PR page la keezha **CI - PR Test** oodum → ✅

## STEP 6: TL review → Approve → Merge

TL account la:
1. PR open → **Files changed** → changes paakuradhu
2. **Review changes → Approve → Submit**
3. **Merge pull request → Confirm merge**

## STEP 7: Auto test + deploy paarunga

**Actions** tab → "Test and Deploy" oodum:
- `test` job ✅
- `deploy` job: "🚀 Server ku deploy pannuren... 🎉 Deploy mudinjudhu!"

Idhu thaan full flow! 🎉

## STEP 8 (Try pannunga): Test fail aanaa enna aagum?

Pudhu branch la `app.js` change pannunga, aana test update pannaadhinga → push → PR.
- CI ❌ fail aagum
- Branch protection irukkradhaala **Merge button block aagum**
- So broken code server ku pogave pogaadhu ✅

---

## Real server ku deploy panna (apram)

1. Server la: `git clone` panni `/var/www/pipeline-demo` la vaiyunga, `pm2` install pannunga
2. SSH key create pannunga: `ssh-keygen -t ed25519 -f gh_deploy_key`
   - `gh_deploy_key.pub` → server la `~/.ssh/authorized_keys` la add
3. GitHub → **Settings → Secrets and variables → Actions** la add:
   - `SERVER_HOST` = server IP
   - `SERVER_USER` = ubuntu / root
   - `SERVER_SSH_KEY` = `gh_deploy_key` file content
4. `deploy.yml` la "Demo deploy" step delete panni, "Deploy via SSH" step uncomment pannunga

Adhukku apram merge pannina, real server la update aagidum.
