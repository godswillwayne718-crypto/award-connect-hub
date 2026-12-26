# Immediate access after signup

## Goal
Let people create a TIAN account with their name, email and password and immediately continue into account setup, without entering an email code or opening a confirmation link. Preserve the existing design.

## Changes
1. Enable automatic email confirmation in Lovable Cloud, explicitly as requested. Verify the saved setting.
2. Update account creation so successful signup with a session continues straight to account setup. Remove the required code-entry screen and avoid claiming an email was sent. If no session is returned, show a clear error rather than granting access without authentication.
3. Keep password sign-in for existing members. Optional email-code sign-in can remain, but will not be required for access.
4. Check how previously unconfirmed accounts behave after the change and provide a safe recovery path if they still cannot sign in. Do not silently modify existing users.

## What stays protected
Accounts are still required. Keep passwords, member identity, message privacy, blocking and database access rules unchanged. Skipping email confirmation means ownership of the supplied email is not verified.

## Verification
- Test a fresh signup through the actual form: no confirmation step, signed-in session, account setup opens.
- Confirm the profile is created and remains available after reload.
- Test sign-out followed by password sign-in.
- Add a focused test ensuring signup only grants access when a session exists, and check the preview for build errors.

## Technical details
Use the managed authentication configuration (`auto_confirm_email: true`) rather than bypassing authentication or weakening database policies. Limit screen changes to signup handling and related guidance.