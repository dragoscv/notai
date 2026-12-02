/**
 * Webhook event catalogue.
 *
 * Kept in a plain module — NOT a `'use server'` actions file — because Next 16
 * rejects a `'use server'` file that exports anything other than async
 * functions, and this is a data array + a derived type. (Same reason
 * `@/server/api-log` lives outside the actions folder.)
 */

/**
 * Full list of webhook event names a user can subscribe to. Order is the
 * order rendered in the picker UI. New endpoints opt-in to extras via
 * the `events` field; the schema default still only includes the three
 * legacy events so existing endpoints don't suddenly fire on more.
 */
export const WEBHOOK_EVENTS = [
  'note.created',
  'note.updated',
  'note.archived',
  'note.deleted',
  'note.restored',
  'note.shared',
  'note.unshared',
  'note.share_accepted',
  'note.published',
  'note.unpublished',
  'note.tagged',
  'note.untagged',
  'comment.created',
  'comment.resolved',
  'comment.deleted',
] as const;

export type WebhookEvent = (typeof WEBHOOK_EVENTS)[number];
