# Setting up and running a research community group on Bonfire: a playbook

**Draft, 17 December 2026.** Written by eLife Pathways for NLnet milestones 5a and 5b.

This playbook is for a researcher or small team who want an online space for their community: a journal club, a lab group, a preprint review group. You do not need technical skills to follow it. Each step says what to do, what you should see, and what to do if you do not.

> **How far to trust it.** The steps are built from Bonfire's own documentation, version **v1.1.3-community-alpha.10**, read on 17 December 2026. They have not yet been tried with a live community. Bonfire is still changing, so check the version of your instance against the one above. Steps marked **[VERIFY]** are ones the documentation does not spell out. Check them on your instance and tell us what you find.

Licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This covers our own text. Bonfire's documentation and screenshots belong to the Bonfire project, and credit is given where we use them.

## Contents

1. [Before you start: decide six things](#1-before-you-start-decide-six-things)
2. [Get an instance and an account](#2-get-an-instance-and-an-account)
3. [Create the group](#3-create-the-group)
4. [Write your community rules](#4-write-your-community-rules)
5. [Name the people in charge](#5-name-the-people-in-charge)
6. [Let people in](#6-let-people-in)
7. [Test it before you invite anyone](#7-test-it-before-you-invite-anyone)
8. [The six roles and how they work in Bonfire](#8-the-six-roles-and-how-they-work-in-bonfire)
9. [Day to day: handling reports](#9-day-to-day-handling-reports)
10. [Things Bonfire cannot do yet](#10-things-bonfire-cannot-do-yet)
11. [If something goes wrong](#11-if-something-goes-wrong)
12. [Optional: finer control with circles and boundaries](#12-optional-finer-control-with-circles-and-boundaries)
13. [What has and has not been tested](#13-what-has-and-has-not-been-tested)

## 1. Before you start: decide six things

Settle these with the people who will run the group. It takes about half an hour, and it saves awkward changes later.

1. **Run your own space, or use an existing one?** Joining an instance someone else runs is the quickest. Running your own gives you control but needs technical help (see step 2).
2. **Who can read your posts?** Anyone on the web, or only members?
3. **How do people become members, and who decides?** Anyone can join, or people ask and a host decides, or people are invited.
4. **Who are your hosts and caretakers?** Name at least **two hosts**, so that one person is never the only one who can act.
5. **What are your conduct rules?** A few plain lines is enough. You will publish them in step 4.
6. **What does "public" mean?** Posts marked public can be copied by other servers and people, and other servers may ignore your settings. Do not put anything in a public group that you would not say in public.

### Choosing a preset

When you create a group (step 3), Bonfire asks you to pick one of four presets. Use this table to choose now.

| Preset | Who can find the group | Who can join | Who can post | Reaches other servers |
|---|---|---|---|---|
| Open network | Anyone, anywhere | Anyone | Anyone | Yes |
| Local community | Anyone | Users of this instance | Users of this instance | No |
| Announcement channel | Anyone, anywhere | Invite only | Moderators only | Yes |
| Private club | Users of this instance | On request | Members | No |

Our suggestion, which is not Bonfire's: a **Private club** suits a lab group or a journal club that wants to talk freely. A **Local community** suits an open reading group. An **Announcement channel** suits news and calls for papers. In a Private club, people can see that the group exists and ask to join, but only members can read the posts. You can change the settings later, and if you change any one setting Bonfire calls the group "Custom".

## 2. Get an instance and an account

### Option A: join an existing instance

Choose an instance whose rules suit your community. Some instances are invite-only, so you may need an invite link.

### Option B: run your own instance

There are several ways to host Bonfire. The one we recommend is [Co-op Cloud](https://docs.coopcloud.tech/operators/tutorial/), which has a [Bonfire recipe](https://git.coopcloud.tech/coop-cloud/bonfire). Start with the Co-op Cloud new operators tutorial, which uses a different app as its example, then follow the recipe's instructions for Bonfire. The recipe is marked alpha, and its latest release (checked 17 December 2026) names Bonfire 1.1.2, so compare that with the version at the top of this playbook. Our own deployment write-ups cover two others:

- On your own server with NixOS: [1b](https://github.com/sciety/sciety/blob/main/docs/nlnet-deliverables/1b.md) and [1c](https://github.com/sciety/sciety/blob/main/docs/nlnet-deliverables/1c.md).
- On Kubernetes: [2b](https://github.com/sciety/sciety/blob/main/docs/nlnet-deliverables/2b.md) and [2d](https://github.com/sciety/sciety/blob/main/docs/nlnet-deliverables/2d.md).

Once the instance is running, check four things before you go on:

- You can sign in as the instance administrator.
- Email works, so that people can confirm their accounts.
- ORCID sign-in is on, if you want members to have a verified researcher identity.
- Backups are running.

### Create your account and a profile

1. Go to your instance's address and press **Sign Up**.
2. Enter a username, an email address and a password.
3. Open the email Bonfire sends you and use the confirmation link. If the page shows a button, press it.
4. Open your account settings, choose **Profiles**, and press **Create Profile**.
5. Set a username, a display name and a short bio.
6. Choose your privacy settings: whether people must ask before they can follow you, whether your profile can be found, and whether your content can be searched.

**You should see:** your new profile when you open your account.

Tip: if you run the group on behalf of a team, create a separate community profile for the group, so that your personal posts stay separate. Profiles are separate identities by default, and you can switch between them when you post.

## 3. Create the group

1. In the sidebar, open **Groups**.
2. Press **Create group**.
3. Give the group a name and a short description. Say plainly who it is for.
4. Choose your preset (see the table in step 1).
5. Save.

**You should see:** your new group, with a **Moderator** label and a **Manage** button in its header. You are the group's first moderator.

### Check the settings

Press **Manage** to open **Group settings**. It has these sections:

- **Members**
- **Access & participation**
- **Manage moderators**
- **Community rules**
- **Moderation**
- **Instance settings** (for instance administrators only)
- **Archive group**

Open **Access & participation** and check that it matches what you decided in step 1. Changes apply from the moment you save.

If your group has topics, Bonfire will then ask whether to apply the new access settings to the topics. All topics are ticked. Untick any you want to keep as they are, and press **Apply**.

## 4. Write your community rules

1. In **Group settings**, open **Community rules**.
2. Write your conduct rules in a few plain lines. Say what is welcome, what is not, and what happens if someone breaks the rules.
3. Save.

**You should see:** your rules in the **Rules** panel beside the group.

Keep them short enough that a new member will read them.

## 5. Name the people in charge

1. In **Group settings**, open **Manage moderators**.
2. Search for a member and add them as a moderator.

**Three things to know first:**

- A person from another instance must **already be a member** before you can make them a moderator.
- **Every moderator has full rights in the group**, including adding and removing other moderators. Only name people you trust.
- The last moderator cannot be removed, so the group is never left without one.

Name at least **two** moderators now. Bonfire's documentation does not name the menu item for removing a moderator, so look in **Manage moderators** when you need to. **[VERIFY]**

## 6. Let people in

How people join depends on your preset.

- **People who can join straight away** press **Join**.
- **People who must ask** press **Request to join**. Their button then reads **Pending**, and they can withdraw the request.
- **Invite-only groups** show no join button.

### Approving requests

Requests appear in your notifications and in **Moderation**.

1. Open the request.
2. Choose **Approve** to make the person a member, or **Decline**.

**Important: Bonfire does not tell the person what you decided.** Message them yourself, so that nobody waits for an answer that never arrives.

If you decline someone by mistake, the request stays visible to moderators with an **Approve instead** option.

### Adding someone directly

For people on your own instance, open **Members** and use **Add member**.

## 7. Test it before you invite anyone

Do this with a second account, one that is not a moderator. A colleague or a spare account will do.

| Check | What you should see |
|---|---|
| Find the group from the second account | You can find it, or not, exactly as your preset says |
| Ask to join, or join | The button says **Join** or **Request to join** as expected |
| As a moderator, approve the request | The second account becomes a member |
| Read the group's posts from the second account | Members can read. People who are not members can read only if your preset allows it |
| Post from the second account | Members can post. In an Announcement channel, only moderators can |
| Reply to a post from the second account | The reply appears |
| As a moderator, open a post's menu | You can see the moderator actions in step 9 |

If anything is different from what you chose in step 1, go back to **Access & participation** and correct it before you invite anyone.

Last, publish your community rules and tell your members who the hosts are.

## 8. The six roles and how they work in Bonfire

Your group can use six roles, from least to most access. The roles describe responsibilities. This table also says how each one works in Bonfire's Groups feature.

| Role | Who holds it | In Bonfire |
|---|---|---|
| **Reader** | Anyone, signed in or not | Can read what the group makes public. Cannot like, reply or post |
| **Follower** | Signed in, not yet a member | Follows the group, so public group posts appear in their home feed. By our definition they do not reply or post in the group **[VERIFY]** |
| **Member** | Researchers the group accepts | Joined the group. Can start discussions, reply, mention, message and tag, as your preset allows |
| **Host** | 2 to 5 volunteers | A group **moderator**. Reviews reports, approves requests, hides, locks and pins posts |
| **Caretaker** | 1 or 2 organisers | Also a group **moderator**, with the group's final say by agreement |
| **Restricted** | Accounts that caused problems | Silenced, ghosted, blocked or removed from the group (see step 9) |

> **Bonfire does not separate Hosts from Caretakers inside a group.** In Groups there is one moderator level. Every moderator has full rights in the group, including adding and removing other moderators, and Bonfire's documentation lists Delete among the moderator actions on a post. So the difference between a Host and a Caretaker is a **rule you agree**, not something Bonfire enforces. We suggest: Hosts review and hide, and only Caretakers delete or remove members. Step 12 describes an optional way to try to build the difference into Bonfire's settings, but we have not confirmed that it works.

## 9. Day to day: handling reports

**Agree a rhythm** for checking reports, for example every weekday morning, and write it down. Reports on a group's posts go to that group's moderators. A report about the group itself goes to your instance's moderators.

**Where to find reports.** Bonfire's documentation gives two places: **Moderation** in the group's settings, and a **Flags** section in the sidebar. **[VERIFY which one your instance uses]**

### Handle a report in small steps

1. Open the report. Read the post and the reason given.
2. If you are unsure, talk to another host before acting.
3. Choose the lightest action that solves the problem (see below).
4. Tell the person what happened and why.
5. Write a line in your log: the date, what you did, and why.

### Actions, from light to heavy

- **Dismiss the report.** This applies on your instance only.
- **Hide** a post (and **Unhide** it later).
- **Lock** a discussion, so nobody can reply. The author cannot reopen a discussion that a moderator locked.
- **Remove from group.** Takes the post out of the group.
- **Delete.** On a post from another instance, this removes only the copy on yours.
- **Ban a member** from the group only: **Silence**, **Ghost** or **Block**. **[VERIFY what each does on your instance.]** A ban does not remove the person, so also use **Remove from the group** from the **Members** list (press the shield beside their name).
- **Pin** a useful post: open it and choose **Pin this activity**, then **Pin to top of group** or **Pin to top of topic**.

**Before you remove a member, ask a second host.** Bans and removed posts cannot yet be undone (see step 10), so slow is better than sorry.

### Expect spam

Open groups attract spam. In **Access & participation**, limit who can reply, for example to members only.

### When you need to stop

**Archive group** closes the group. People can still read it, but nobody can post. It is the only way to close a group, and you can restore it later.

## 10. Things Bonfire cannot do yet

These come from Bonfire's own documentation. Read them before you rely on a setting.

- **You cannot lift a ban** from the group page yet. Treat a ban as permanent.
- **A removed post cannot be restored** yet.
- You cannot reopen a thread that a moderator locked.
- **Groups cannot be handed over or moved** to another instance yet. Archiving is the only way to close one.
- **Moderator actions on a group hosted elsewhere** are undone if that group's instance refuses them. You cannot yet change a remote group's moderators or name.
- **Public means public.** Settings cannot hide a public post from particular people, cannot stop copying or screenshots, and other servers may ignore your settings.
- **Private groups are not end-to-end encrypted.** The people who run the server can reach the data.
- A group that does not connect to other servers keeps its posts on your instance, even if a post is marked "Public".
- A reply takes the audience of the post it replies to, unless the author picks another.

## 11. If something goes wrong

| What you see | What to try |
|---|---|
| A member says they cannot see a topic's page | Open **Access & participation**, save it again, and apply it to the topics when asked |
| A person says they asked to join and heard nothing | Bonfire does not notify them of your decision. Check **Moderation** for the request, then message them yourself |
| Someone joined a remote group and it has not appeared | Joining a remote group can take a while to be confirmed. Wait, then check again |
| A moderator action on a remote group did not stick | The group's own instance can refuse it. The option **Apply it here now** applies it on your instance straight away |
| Spam is getting in | Limit who can reply (step 9). Report spam accounts to your instance moderators |
| You cannot add someone as a moderator | They are on another instance and are not yet a member. Add them as a member first |

## 12. Optional: finer control with circles and boundaries

You do not need this section to run a group. Use it if you want to try to build the difference between Hosts and Caretakers into Bonfire's settings, or if you want custom permissions for particular people. Bonfire's documentation does not say what each role can and cannot do, so test the result before you rely on it.

A **circle** is a named list of people. A **boundary** says what each circle may do with a post: read, reply, like, boost or quote. Circles are private by default.

*Source for this section: Bonfire documentation, [Boundaries: a user guide](https://docs.bonfirenetworks.org/boundaries.html). Screenshots are from that page, used with credit to the Bonfire project **[permission to be requested before publication]**.*

### Create a circle and add people

1. Open your settings and find **Circles**.

   ![Circles in settings. Source: Bonfire documentation](https://docs.bonfirenetworks.org/assets/settings-circles.png)

2. Create a circle. Make one each for Members, Hosts, Caretakers and Restricted.

   ![Creating a circle. Source: Bonfire documentation](https://docs.bonfirenetworks.org/assets/circle-create.png)

3. Open the circle and use the members button to search for and add people. You can also use the circle button on someone's profile.

   ![Adding members to a circle. Source: Bonfire documentation](https://docs.bonfirenetworks.org/assets/circle-members.png)

4. To see what a circle has posted, open the circle and click its **Feed** tab.

### Set a boundary on a post

1. Write your post.
2. Click the boundary dropdown above it. It shows the current setting, for example "Public".
3. Pick a preset: **Public**, **Local**, **Follows** or **Mentions**.
4. Use the switches beside each circle or person to set each action: read, reply, like, boost, quote.
5. Publish.

   ![The boundary dropdown. Source: Bonfire documentation](https://docs.bonfirenetworks.org/assets/boundary-full-modal.png)

If two settings disagree, **No beats Yes, and Yes beats Neutral**. A "No" always wins.

### Save your settings as a preset

1. Open **Boundary presets** in your settings.
2. Create a preset: give it a name, choose circles or people, and set what each may do.
3. Your preset now appears in the post composer's list. To make it the default, use the **Boundary extension settings**.

   ![Boundary presets in settings. Source: Bonfire documentation](https://docs.bonfirenetworks.org/assets/settings-boundary-presets.png)

### Give each circle a role

Bonfire's roles run from **Read**, **Interact**, **Participate** and **Contribute** up to **Moderator** and **Caretaker**. There are also three negative roles: **Cannot Read**, **Cannot Interact** and **Cannot Participate**. Match them to your circles like this:

| Circle | Bonfire role |
|---|---|
| Hosts | Moderator |
| Caretakers | Caretaker |
| Members | Contribute |
| Restricted | Cannot Participate (or Cannot Read, for serious cases only) |

Bonfire's documentation lists the roles but does not give the exact steps for assigning a role to a circle. **[VERIFY on your instance and record the steps here.]** It also does not say what the Moderator role cannot do, so we cannot promise that giving your Hosts the Moderator role stops them deleting posts. Check this on your instance first. Bonfire also has a way to look up one person and preview their computed permissions, which is the best way to check that a role does what you intended. The documentation does not name the menu item. **[VERIFY]**

Do not rely on boundaries to hide anything public. They cannot.

## 13. What has and has not been tested

- **Built from** Bonfire's published documentation (v1.1.3-community-alpha.10, read 17 December 2026). **Not yet tested** with a live community.
- The group steps have **not been tried by us** since the shared eLife instance was retired. Please test them on a current Bonfire instance before relying on them, and record any differences.
- Bonfire's documentation does not say how administrators assign roles, or how to lift a ban or remove a moderator.
- Roles for discussions on Bluesky (ATProto) are **not covered**.
- **Screenshots.** Only the optional circles and boundaries steps (step 12) are illustrated, using Bonfire's own screenshots. The steps for signing up, creating a group and setting it up have no screenshots yet, because the instance we used has been retired. Each of those steps says what you should see instead.
- An earlier draft of the roles and setup steps was reviewed by Mark Williams, who noted that recent changes to Bonfire, in particular the addition of groups, may date advice on circles and boundaries. This version puts Groups first for that reason. **This version has not yet been reviewed.**

## Credits

Based on the documentation of the [Bonfire project](https://bonfirenetworks.org), in particular [Running a Group](https://docs.bonfirenetworks.org/group-moderation.html), [Groups](https://docs.bonfirenetworks.org/groups.html), [Bonfire Boundaries: A User Guide](https://docs.bonfirenetworks.org/boundaries.html), [Moderator Tools](https://docs.bonfirenetworks.org/moderator-tools.html), [Admin Tools](https://docs.bonfirenetworks.org/admin-tools.html) and [Getting Started](https://docs.bonfirenetworks.org/getting-started.html). The work was funded by NLnet through the NGI0 fund.
