-- Migration : retrait de la notification Telegram des soumissions.
-- Contexte : plan corp-ai `vtt-bzh-notification-issues` (2026-11-02). Le workflow Modération
-- de corp-ai relève les soumissions toutes les 3 h et ouvre une issue GitHub par rando.
-- L'Edge Function `notify-new-event` et ses secrets (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID,
-- WEBHOOK_SECRET) sont supprimés en même temps.

drop trigger if exists notify_new_event_trigger on public.events;
drop function if exists public.notify_new_event_webhook();
