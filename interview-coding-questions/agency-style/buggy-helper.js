/**
 * Checks whether a campaign item is active at a given timestamp.
 * Active requires status === "published" and `now` within [startsAt, endsAt] inclusive.
 *
 * @param {object} item
 * @param {Date} [now=new Date()]
 * @returns {boolean}
 */

function isActiveCampaign(item, now = new Date()) {
  if (!item || typeof item !== "object") return false;

  const status =
    typeof item.status === "string" ? item.status.trim().toLowerCase() : "";
  if (status !== "published") return false;

  const currentTime =
    now instanceof Date && !Number.isNaN(now.getTime())
      ? now.getTime()
      : Date.now();

  if (
    item.startsAt !== undefined &&
    item.startsAt !== null &&
    item.startsAt !== ""
  ) {
    const startDate =
      item.startsAt instanceof Date
        ? item.startsAt
        : new Date(String(item.startsAt));
    if (Number.isNaN(startDate.getTime())) return false;
    if (currentTime < startDate.getTime()) return false;
  }

  if (item.endsAt !== undefined && item.endsAt !== null && item.endsAt !== "") {
    const endDate =
      item.endsAt instanceof Date ? item.endsAt : new Date(String(item.endsAt));
    if (Number.isNaN(endDate.getTime())) return false;
    if (currentTime > endDate.getTime()) return false; // fixed: was returning true past endsAt
  }

  return true;
}

function normalizeCampaignItems(rawItems, now) {

}