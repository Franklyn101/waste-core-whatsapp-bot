// server.js and scripts/restore-backup.js use firebase-admin's namespaced
// API (admin.apps, admin.credential.cert, admin.firestore(), admin.auth()).
// firebase-admin 14 removed it and crashed the server on start, so check the
// installed version still provides it. (The other tests use a fake.)
const test = require("node:test")
const assert = require("node:assert/strict")

test("installed firebase-admin has the API server.js uses", () => {
  const admin = require("firebase-admin")
  assert.ok(Array.isArray(admin.apps), "admin.apps")
  assert.equal(typeof admin.initializeApp, "function")
  assert.equal(typeof admin.credential?.cert, "function")
  assert.equal(typeof admin.firestore, "function")
  assert.equal(typeof admin.firestore.Timestamp?.fromDate, "function")
  assert.equal(typeof admin.auth, "function")
})
