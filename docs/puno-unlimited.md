# Punô Unlimited

One payment of ₱149, once, for as many alkansya at the same time as the saver wants. Three stay free. It will also let its owner host a paluwagan in [Salò](#opening-salò-with-it), a part of this app that is not made yet. Invited friends join free. There is no sign-up, no email and no password.

Until the two `VITE_SUPABASE_` values below are set in Vercel, none of this shows and the app works as it did before.

## How it works

1. The first time the app opens online, Supabase gives the phone an anonymous user. The phone keeps it and uses it from then on.
2. Starting a fourth alkansya, or resuming a stopped one while three are running, opens the ₱149 screen as a pop-up: two pictures, the price and that it is paid once. The rest is behind its info button, in `why` and `how` in the words of each language. It is also in Settings. Finished and stopped alkansya don't count toward the three.
3. `create-purchase` makes the bill. The price is in `supabase/functions/_shared/product.ts` and the app never sends one. The buyer pays on PayMongo's own page.
4. PayMongo calls `payment-webhook`. The signature, reference, status, amount and currency are all checked, and only then is `unlimited_alkansya` granted. If the webhook is late, `check-purchase` asks PayMongo directly, with the same checks. The address the buyer returns to unlocks nothing.
5. The app keeps the last answer for 30 days, so it stays unlocked with no signal.
6. `recovery` makes a code like `PUNO-XXXXX-XXXXX-XXXXX-XXXXX-XXXXX`: 125 random bits, shown once, kept only as a SHA-256 hash. Typing it on another phone unlocks that phone. Five wrong tries an hour for each user, 30 for each network. One purchase can be open on five phones; a sixth takes the place of the one restored longest ago, never of the buyer's.

The savings record stays in LocalStorage under the same key and shape, and is never sent to Supabase. A refund brings back the limit of three and removes no alkansya.

Someone who edits the app on their own phone can get past the limit there, as in any app that keeps its data on the phone. They get no purchase, no recovery code and no unlock on another phone, and the next check online puts it right.

| Where | What |
| --- | --- |
| `src/unlimited.js`, `src/Unlimited.jsx` | who has it, the price shown, and the screens |
| `src/words.js`, `src/words-en.js`, `src/wika/` | the captions in 13 languages: `UNLIMITED` and `CODE`. The price is in pesos in all of them, whatever currency is picked in Settings |
| `supabase/migrations/` | tables, row level security and the rules for granting |
| `supabase/functions/` | the four functions; `_shared/paymongo.ts` is the gateway |
| `supabase/tests/` | the tests, and a pretend PayMongo |

## Setting it up

All of it can be done in a browser. Do it once in test mode, on the preview of this branch, before anything is live. **Type the keys only into the Supabase and Vercel pages, never into the repo, a chat or an issue.**

### 1. Supabase

1. Make a project at supabase.com. Singapore is the nearest region.
2. **Authentication → Sign In / Providers**: turn on **Allow anonymous sign-ins**, and leave **Allow new users to sign up** on. This has to be done by hand.
3. **Project Settings → Integrations → GitHub**: connect this repository, with working directory `.` and **Deploy to production** on. For the test, set the production branch to `puno-unlimited`; change it to `main` when it goes live. Supabase then applies the migration and deploys the four functions on the next push to that branch. If nothing has been pushed since, any small commit starts it.

   With a computer, this does the same:

   ```sh
   npx supabase login
   npx supabase link --project-ref <project ref>
   npx supabase db push
   npx supabase functions deploy
   ```

4. Check that **Table Editor** shows `purchases` and `entitlements`, and **Edge Functions** shows four functions.

### 2. PayMongo

1. Make an account. Test mode works at once; live payments need PayMongo to approve the business first.
2. In test mode, copy the secret key (`sk_test_...`).
3. **Developer Tools → Webhooks → Add Endpoint**, with the address `https://<project ref>.supabase.co/functions/v1/payment-webhook` and these events: `checkout_session.payment.paid`, `payment.failed`, `payment.refund.updated`. Copy the secret it shows (`whsk_...`).

### 3. Secrets, in Supabase → Edge Functions → Secrets

| Name | Value |
| --- | --- |
| `APP_URLS` | the addresses of the app, with commas between, no slash at the end. For the test, the preview address; for live, `https://puno-iponchallenge.vercel.app` |
| `PAYMONGO_SECRET_KEY` | `sk_test_...`, later `sk_live_...` |
| `PAYMONGO_WEBHOOK_SECRET` | `whsk_...` of the same mode |
| `PAYMONGO_METHODS` | optional. Default `gcash,paymaya,qrph,card`. Leave out any that PayMongo has not turned on for the account, or the checkout may refuse to open |
| `PAYMENT_PROVIDER` | optional. Default `paymongo` |

Supabase gives the functions its own service key. It never goes anywhere else.

### 4. Vercel → Settings → Environment Variables

For the test, tick **Preview** only. Both values are made to be public.

| Name | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | `https://<project ref>.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_...` from Project Settings → API Keys. **Never** the `sb_secret_` or `service_role` key |
| `VITE_ANDROID_SALE` | leave out. See below |

Then redeploy, because Vercel reads these only when it builds.

### 5. Try it on the preview, with test payments

- [ ] Start three alkansya, then a fourth: the ₱149 screen shows.
- [ ] Go to the payment page and come back without paying: nothing changes.
- [ ] Fail a payment: it says so, and trying again works.
- [ ] Pay: it unlocks, and the three alkansya are as they were.
- [ ] Turn on airplane mode and reopen: still unlocked.
- [ ] Make a recovery code and use it in another browser or phone.
- [ ] Refund it in PayMongo: after reopening online the limit is back, and every alkansya is still there.
- [ ] In Supabase, `webhook_events` has a row for each payment. If it is empty, the webhook address or secret is wrong, even though the app may still unlock by asking PayMongo itself.

### 6. Go live

1. Read `privacy.html`, correct anything that is not so, and put the day it goes live in it.
2. In PayMongo live mode, make the webhook again. Put the live key, the live webhook secret and the live address in the Supabase secrets.
3. Set the Supabase production branch to `main`.
4. In Vercel, tick **Production** for the two values, then merge.
5. Buy it once for real, and refund it.

To take it off sale, remove the two values in Vercel and redeploy. That also hides it from people who paid, so do it only in an emergency.

## The Android app

The app on Google Play opens this same site. Google Play wants its own billing for anything digital that is unlocked inside an app, and a web checkout there can get the app removed. So inside the Android app there is no price, no checkout and no mention of buying. A recovery code still works, and because the app shares its storage with Chrome, someone who bought in Chrome on the same phone normally has it already.

`VITE_ANDROID_SALE=web` shows the checkout there too. Set it only if Google allows it for this app.

To sell inside it later, use Play Billing through the Digital Goods API: add an adapter that checks the purchase token with Google on the server, and have it call `record_payment` as the webhook does. Tables, unlock and recovery stay the same.

## Opening Salò with it

Salò: Pinoy Paluwagan will be inside this same app. It is not made yet, and the ₱149 screen says so, on the sticker over its picture (`soon` in the words of each language). Take the sticker off the day it opens, and change the `salo` line in `why`. Nothing below is built, apart from what it says Punô already has.

**Only the host needs Unlimited.** Invited friends join free, and never meet the ₱149 screen for joining. There is no second product and no second price: the same `unlimited_alkansya` opens both.

### 1. Ask the database, never the phone

`puno-unlimited` in LocalStorage is only for drawing screens, and anyone can edit it. Salò holds records that other people rely on, so its tables have to check for themselves. This function, in a migration for Salò, answers only about the person who asks:

```sql
create function public.has_unlimited() returns boolean
language sql stable security definer set search_path = '' as $$
  select public.has_entitlement((select auth.uid()), 'unlimited_alkansya');
$$;
revoke all on function public.has_unlimited() from public, anon;
grant execute on function public.has_unlimited() to authenticated;
```

Then a rule on the table decides who may host one:

```sql
create policy "a host needs Unlimited" on public.paluwagan
  for insert to authenticated
  with check (host = (select auth.uid()) and (select public.has_unlimited()));
```

Put no such check on the table of members. To draw a screen, use what `src/unlimited.js` already knows.

Check it when a paluwagan is started, not every time one is opened. After a refund, one that is running should go on to its end, because the other members have money in it.

### 2. It is already the same person

Inside the same app, at the same address, Salò uses Punô's own Supabase client and its anonymous user. There is nothing to link, no code to enter and no address to add to `APP_URLS`, and it takes none of the **five places** of a purchase. An invited friend who opens the link gets an anonymous user the same way.

If Salò is built as a page of its own under `/salo`, it is still the same user: make its client with the same `storageKey`, `puno-auth`, and have Punô's service worker leave `/salo` alone.

Salò needs its own keys in LocalStorage, apart from `puno`, so that neither can spoil the other's record.

A paluwagan runs for months between several people, so losing a phone matters more there than in Punô. The recovery code brings back Unlimited only, not a place in a paluwagan. That needs a way of Salò's own.

### 3. Privacy and the Android app

Salò gets its own privacy policy, as if it were a separate app. Keep it out of `privacy.html`, which is about Punô.

Inside the Android app, a host without Unlimited may be told that it is needed, but with no price, checkout or mention of buying, as above. Joining works there for everyone.

## Another gateway

Write a file beside `paymongo.ts` with the four calls in `providers.ts` (`create`, `fetch`, `expire`, `read`), add it to the list there, and set `PAYMENT_PROVIDER`. A gateway must be able to sign its webhooks.

## Looking after it

**Someone lost their code.** Ask when and how they paid, and find that payment in PayMongo. Its reference number is the `id` in our `purchases` table. Be sure it is theirs, because a new code hands the unlock to whoever holds it. In the Supabase SQL Editor:

```sql
select public.support_recovery_code('<reference number>');
```

It makes a new code and cancels the old one. Nobody else can run it.

**A refund** is made in PayMongo, and the unlock closes by itself. Part of the amount given back leaves it open.

**A chargeback** sends no event this handles. To close that unlock:

```sql
update public.entitlements set status = 'revoked', revoked_at = now()
where purchase_id = '<reference number>';
```

**Old anonymous users** are never removed by Supabase. To clear those unused for a year, sparing everyone who paid or restored:

```sql
delete from auth.users u
where u.is_anonymous
  and coalesce(u.last_sign_in_at, u.created_at) < now() - interval '1 year'
  and not exists (select 1 from public.entitlement_users e where e.user_id = u.id)
  and not exists (select 1 from public.purchases p where p.user_id = u.id);
```

**Limits to know.** Supabase allows 30 new anonymous users an hour from one network. Someone past that can still save; only buying waits. PayMongo turns a webhook off after repeated failures, so look at it there now and then. If bots ever make users in bulk, Supabase offers CAPTCHA, which the app would need a small change for.

## Testing

```sh
npm test                 # the app, the captions, the codes and PayMongo's signatures. Needs nothing else
```

The database and the functions need Docker:

```sh
npx supabase start
npx supabase functions serve --env-file supabase/tests/functions.env    # leave it running
npm run test:backend     # in another terminal
```

To click through it by hand, with the same two running:

```sh
node supabase/tests/pekeng-paymongo.mjs    # a pretend PayMongo, with buttons for paid, late, failed and cancelled
VITE_SUPABASE_URL=http://127.0.0.1:54321 VITE_SUPABASE_PUBLISHABLE_KEY=<from npx supabase status> npm run dev
```
