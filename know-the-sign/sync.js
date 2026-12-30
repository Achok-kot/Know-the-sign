/* ── sync.js  –  AWS AppSync anonymised CHW data sync ──────────────────────
 *
 *  HOW TO CONFIGURE
 *  ─────────────────
 *  1. Deploy the Amplify backend (see amplify-schema.graphql).
 *  2. Replace the two placeholder values below with your real endpoint + key.
 *  3. The app will automatically queue records offline and flush when online.
 *
 *  PRIVACY GUARANTEE (SRS §2.5, §5.3)
 *  ─────────────────────────────────────
 *  Only anonymised fields are ever sent:
 *    county, urgency level, symptom IDs, ISO week label.
 *  No name, age, phone number or device ID is included.
 *  Each payload is kept under 5 KB (SRS §3.4).
 * ─────────────────────────────────────────────────────────────────────────── */

var APPSYNC_ENDPOINT = "https://YOUR_APPSYNC_ID.appsync-api.YOUR_REGION.amazonaws.com/graphql";
var APPSYNC_API_KEY  = "da2-XXXXXXXXXXXXXXXXXXXX";

var SYNC_QUEUE_KEY = "kts_sync_queue";

/* GraphQL mutation – matches amplify-schema.graphql */
var CREATE_RECORD_MUTATION =
  "mutation CreateCHWRecord($input: CreateCHWRecordInput!) {" +
  "  createCHWRecord(input: $input) { id county level week }" +
  "}";

/* ── Queue a record for later sync ── */
function queueSync(record) {
  try {
    var q = getSyncQueue();
    q.push(record);
    localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(q));
  } catch(e) {}
  // Try immediately if online
  if (navigator.onLine) { flushSyncQueue(); }
}

function getSyncQueue() {
  try {
    var raw = localStorage.getItem(SYNC_QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch(e) { return []; }
}

/* ── Flush queue to AppSync ── */
function flushSyncQueue() {
  if (!navigator.onLine) return Promise.resolve();
  if (APPSYNC_ENDPOINT.indexOf("YOUR_APPSYNC_ID") !== -1) {
    // Backend not yet configured – silently skip
    return Promise.resolve();
  }

  var queue = getSyncQueue();
  if (!queue.length) return Promise.resolve();

  /* Send records one at a time to stay under 5 KB per payload (SRS §3.4) */
  var record = queue[0];
  var body = JSON.stringify({
    query: CREATE_RECORD_MUTATION,
    variables: {
      input: {
        county:  record.county,
        level:   record.level,
        signIds: (record.signIds || []).join(","),
        week:    record.week
      }
    }
  });

  return fetch(APPSYNC_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": APPSYNC_API_KEY
    },
    body: body
  })
  .then(function(res) { return res.json(); })
  .then(function(json) {
    if (json.errors) { throw new Error(JSON.stringify(json.errors)); }
    // Remove successfully sent record from queue
    var remaining = getSyncQueue();
    remaining.shift();
    localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(remaining));
    // Recurse until queue is empty
    return flushSyncQueue();
  })
  .catch(function(err) {
    console.warn("KTS sync error:", err);
    return Promise.resolve(); // keep record in queue for next attempt
  });
}

/* ── Auto-flush when connection is restored ── */
window.addEventListener("online", function() { flushSyncQueue(); });
