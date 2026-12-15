# Rounds community on Discord

A free server for orthopaedic residents and surgeons to share learning resources. The app links to it from the Discuss tab. Spam, abuse and patient details are blocked by Discord's own AutoMod, which uses the same word lists as the app (`src/moderation.js`).

## Set it up (about 10 minutes, you do the account steps)

1. **Make the server.** In Discord choose Add a Server, then Create My Own.
2. **Make a bot.** Open the Discord Developer Portal, create an application, open Bot, and copy the token. Treat the token like a password. Never paste it into a chat, a file in this project, or a commit.
3. **Invite the bot.** In OAuth2 > URL Generator choose the scope `bot`. Give it these permissions: Manage Channels, Manage Roles, Manage Server, View Channels, Send Messages. Open the link and pick your server.
4. **Put the bot's role at the top** of the role list (Server Settings > Roles), above the Moderator role the tool will create.
5. **Copy the server ID.** In Discord Settings > Advanced turn on Developer Mode, then right-click your server and choose Copy Server ID.
6. **Preview, then run.** In PowerShell, from the `rounds` folder:

```powershell
node tools/setup-discord.js <server id> --dry-run
```

```powershell
$env:DISCORD_TOKEN = "<bot token>"; node tools/setup-discord.js <server id>
```

The tool creates:

- **START HERE:** `rules` (posted, read-only), `announcements` (read-only), `introductions`.
- **LEARN:** one channel for each syllabus subject (17).
- **EXAM AND THESIS:** `mcq-of-the-day`, `exam-strategy`, `previous-papers`, `thesis-help`.
- **SHARE:** `share-resources`, `surgical-technique-videos`, `case-discussion`, `cme-and-conferences`, `careers-and-abroad`.
- **HANGOUT:** `off-topic`.
- **STAFF:** a private `mod-log` that gets an alert whenever AutoMod blocks something.
- A **Moderator** role (manage messages and time out members).
- Six **AutoMod** rules: abusive language, ads and scams (with link shorteners), patient details (phone, record and Aadhaar-style numbers), Discord's profanity and slur lists, spam, and mention spam.

Running it again is safe. Anything that exists is left alone, so you can add a channel by hand without it being undone.

7. **Create an invite link.** Right-click the `rules` channel > Invite People > Edit invite link > set Expire After to Never. Copy the link.
8. **Show it in the app.** Put the link in `config.json` as `"discordInvite": "https://discord.gg/..."`, or set the `DISCORD_INVITE` environment variable, then restart the server. Only a `discord.gg` or `discord.com/invite` link is accepted.

## Running the community

- **Make two or three people Moderators** (assign the role by hand). A server with no moderator and a public invite attracts spam.
- **In Server Settings > Safety Setup** turn on a verification level of at least Medium, so brand-new accounts cannot post straight away.
- **Check `mod-log`** now and then. If AutoMod blocks something that was fine, tell us and we will change the word list.
- **Leaked papers and paid-course files:** remove them and explain the rule. Report copyright complaints to the owner.
- **Case discussion:** if a post has patient details, delete it and message the person. The app has the same rule.

## What AutoMod will not do

- It does not read images. Photographs and X-rays can carry names. The rules ask members to remove them, and moderators must watch for this.
- It does not judge whether medical information is correct. Ask members to cite a source, and correct errors in the channel.
- Word lists miss misspellings and other languages. Moderators fill that gap.
- The regular expressions use Discord's own pattern engine. After setup, send a test message with a made-up phone number to confirm the block works on your server.
