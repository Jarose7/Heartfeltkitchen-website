-- december-january-calendar.sql
-- Adds the December 2026 and January 2027 bakery calendar to /classes.
-- Run this manually against the live Render Postgres database, same as the
-- other .sql files: `hkcdb` (render psql) then `\i december-january-calendar.sql`.
-- Does NOT run automatically on server startup.
--
-- Source: Becca's December & January bakery calendar (screenshot), checked
-- against the December website launch PDF and the Nov 30 call. Private
-- bookings (weddings, private classes, tastings, travel) show only as
-- "Closed". Prices, times and checkout links are left blank because none
-- are confirmed yet; Becca can add them from /admin.
--
-- Safe to run more than once. A row is skipped if that date already has an
-- entry matching it (same title, or for the classes and the ball, any entry
-- that day whose title contains the keyword), so anything Becca already
-- added from /admin (with photos or Stripe links) is left alone.

BEGIN;

WITH new_entries (event_date, category, title, description, match_pattern) AS (
  VALUES
    (DATE '2026-12-04', 'Bakery hours', 'Open', NULL, NULL),
    (DATE '2026-12-05', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2026-12-06', 'Bakery hours', 'Open', NULL, NULL),
    (DATE '2026-12-06', 'Class', 'Milk & Cookies with Santa',
      'Children make cookies, meet Santa and take photos while the cookies bake.', '%santa%'),
    (DATE '2026-12-09', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2026-12-11', 'Bakery hours', 'Open', NULL, NULL),
    (DATE '2026-12-12', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2026-12-13', 'Bakery hours', 'Open', NULL, NULL),
    (DATE '2026-12-13', 'Class', 'Christmas Sugar Cookie Decorating',
      'Decorate six cookies and learn piping techniques.', '%sugar cookie%'),
    (DATE '2026-12-14', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2026-12-15', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2026-12-18', 'Bakery hours', 'Open', NULL, NULL),
    (DATE '2026-12-19', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2026-12-20', 'Bakery hours', 'Open', NULL, NULL),
    (DATE '2026-12-20', 'Class', 'Gingerbread House Decorating',
      'Assemble and decorate your own gingerbread house.', '%gingerbread%'),
    (DATE '2026-12-22', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2026-12-23', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2026-12-24', 'Christmas preorders', 'Christmas Preorder Pickups', NULL, NULL),
    (DATE '2026-12-25', 'Bakery hours', 'Closed for Christmas', NULL, NULL),
    (DATE '2026-12-26', 'Bakery hours', 'Closed for Christmas', NULL, NULL),
    (DATE '2026-12-27', 'Bakery hours', 'Closed for Christmas', NULL, NULL),
    (DATE '2026-12-28', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2026-12-29', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2026-12-30', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2026-12-31', 'Event', 'New Year''s Eve Masquerade Ball',
      'A 21+ formal celebration with food, photos, prizes and a midnight countdown.', '%masquerade%'),
    (DATE '2027-01-01', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2027-01-02', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2027-01-03', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2027-01-04', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2027-01-05', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2027-01-06', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2027-01-07', 'Bakery hours', 'Closed', NULL, NULL),
    (DATE '2027-01-08', 'Bakery hours', 'Reopening for 2027', NULL, NULL)
)
INSERT INTO class_events (category, title, description, event_date)
SELECT n.category, n.title, n.description, n.event_date
FROM new_entries n
WHERE NOT EXISTS (
  SELECT 1 FROM class_events e
  WHERE e.event_date = n.event_date
    AND (lower(e.title) = lower(n.title)
         OR (n.match_pattern IS NOT NULL AND e.title ILIKE n.match_pattern))
);

COMMIT;

-- Check what is now on the calendar for these two months:
-- SELECT event_date, category, title FROM class_events
--   WHERE event_date BETWEEN '2026-12-01' AND '2027-01-31' ORDER BY event_date, title;
