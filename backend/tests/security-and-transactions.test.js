import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";

process.env.JWT_SECRET = process.env.JWT_SECRET || "test-handson-jwt-secret-key";
process.env.SKIP_LISTEN = "1";

const { default: app } = await import("../server.js");
const { default: prisma } = await import("../configs/prisma.js");

let server;
let baseUrl = "";

const createdUserIds = [];
const createdEventIds = [];
const createdHelpIds = [];

async function request(path, { method = "GET", token, body } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  return { status: res.status, data };
}

async function registerTestUser(prefix) {
  const email = `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@test.handson.local`;
  const password = "password123";
  const reg = await request("/api/user/register", {
    method: "POST",
    body: { name: prefix, email, password },
  });
  assert.equal(reg.status, 201);
  assert.ok(reg.data?.token);

  const decoded = jwt.verify(reg.data.token, process.env.JWT_SECRET);
  assert.ok(decoded.exp, "JWT must contain an exp claim");
  createdUserIds.push(decoded.id);
  return { id: decoded.id, email, password, token: reg.data.token };
}

describe("HandsOn Backend Security, RBAC & Transaction Hardening", () => {
  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const addr = server.address();
        baseUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (createdHelpIds.length > 0) {
      await prisma.helpRequest.deleteMany({ where: { id: { in: createdHelpIds } } });
    }
    if (createdEventIds.length > 0) {
      await prisma.event.deleteMany({ where: { id: { in: createdEventIds } } });
    }
    if (createdUserIds.length > 0) {
      await prisma.user.deleteMany({ where: { id: { in: createdUserIds } } });
    }
    await prisma.$disconnect();
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it("serves team routes with getAllTeams imported properly (no ReferenceError)", async () => {
    const res1 = await request("/api/team/get-all-teams");
    assert.equal(res1.status, 200);
    assert.ok(Array.isArray(res1.data));

    const res2 = await request("/api/team/");
    assert.equal(res2.status, 200);
    assert.ok(Array.isArray(res2.data));
  });

  it("issues expiring JWTs on register & login and rejects forged Google tokens", async () => {
    const user = await registerTestUser("auth-user");
    const loginRes = await request("/api/user/login", {
      method: "POST",
      body: { email: user.email, password: user.password },
    });
    assert.equal(loginRes.status, 200);
    const decoded = jwt.verify(loginRes.data.token, process.env.JWT_SECRET);
    assert.ok(decoded.exp > decoded.iat);

    const forgedJwt = jwt.sign({ email: user.email, sub: "fake-sub" }, "wrong-secret");
    const googleRes = await request("/api/user/google", {
      method: "POST",
      body: { token: forgedJwt },
    });
    assert.ok([401, 503].includes(googleRes.status), `Expected 401 or 503, got ${googleRes.status}`);
    assert.equal(googleRes.data?.success, false);
  });

  it("verifies payment and increments points using Prisma (no req.user.save TypeError)", async () => {
    const user = await registerTestUser("payer");
    const sessionRes = await request("/api/payment/create-session", {
      method: "POST",
      token: user.token,
      body: { amount: 25, successUrl: "/support" },
    });
    assert.equal(sessionRes.status, 200);
    assert.ok(sessionRes.data?.sessionId?.startsWith("mock_session_"));

    const verifyRes = await request("/api/payment/verify", {
      method: "POST",
      token: user.token,
      body: { sessionId: sessionRes.data.sessionId },
    });
    assert.equal(verifyRes.status, 200);
    assert.equal(verifyRes.data?.points, 100);
  });

  it("blocks mass assignment in updateEvent and updateHelp", async () => {
    const owner = await registerTestUser("owner");
    const other = await registerTestUser("other");

    const evRes = await request("/api/event/create", {
      method: "POST",
      token: owner.token,
      body: {
        title: "Clean Park",
        description: "Community cleanup",
        category: "Environment",
        date: new Date(Date.now() + 86400000).toISOString(),
        startTime: "09:00 AM",
        endTime: "11:00 AM",
        location: "Dhaka",
        maxParticipants: 5,
      },
    });
    assert.equal(evRes.status, 201);
    const eventId = evRes.data.event.id;
    createdEventIds.push(eventId);

    const updateEv = await request(`/api/event/${eventId}`, {
      method: "PUT",
      token: owner.token,
      body: { title: "Updated Clean Park", creatorId: other.id },
    });
    assert.equal(updateEv.status, 200);
    assert.equal(updateEv.data.event.title, "Updated Clean Park");
    assert.equal(updateEv.data.event.creatorId, owner.id);

    const emptyUpdateEv = await request(`/api/event/${eventId}`, {
      method: "PUT",
      token: owner.token,
      body: { creatorId: other.id },
    });
    assert.equal(emptyUpdateEv.status, 400);

    const helpRes = await request("/api/help/create", {
      method: "POST",
      token: owner.token,
      body: {
        title: "Need groceries",
        description: "Delivery help needed",
        location: "Dhanmondi",
        contactInfo: "contact@handson.org",
      },
    });
    assert.equal(helpRes.status, 201);
    const helpId = helpRes.data.helpRequest.id;
    createdHelpIds.push(helpId);

    const updateHelp = await request(`/api/help/${helpId}`, {
      method: "PUT",
      token: owner.token,
      body: { title: "Updated groceries", creatorId: other.id, offers: 999 },
    });
    assert.equal(updateHelp.status, 200);
    assert.equal(updateHelp.data.helpRequest.title, "Updated groceries");
    assert.equal(updateHelp.data.helpRequest.creatorId, owner.id);
    assert.equal(updateHelp.data.helpRequest.offers, 0);
  });

  it("enforces organizer/admin RBAC on pending hours and blocks self-approval or double approval", async () => {
    const organizer = await registerTestUser("organizer");
    const volunteer = await registerTestUser("volunteer");
    const bystander = await registerTestUser("bystander");

    // Plain volunteer without organizer/admin role cannot access pending-hours queue
    const unauthQueue = await request("/api/user/pending-hours", {
      token: volunteer.token,
    });
    assert.equal(unauthQueue.status, 403);

    // Organizer creates an event
    const evRes = await request("/api/event/create", {
      method: "POST",
      token: organizer.token,
      body: {
        title: "Hour Verification Drive",
        description: "Track hours",
        category: "Community",
        date: new Date(Date.now() + 86400000).toISOString(),
        startTime: "10:00 AM",
        endTime: "01:00 PM",
        location: "Banani",
        maxParticipants: 10,
      },
    });
    assert.equal(evRes.status, 201);
    const eventId = evRes.data.event.id;
    createdEventIds.push(eventId);

    // Volunteer joins and logs hours
    const joinRes = await request(`/api/event/join/${eventId}`, {
      method: "POST",
      token: volunteer.token,
    });
    assert.equal(joinRes.status, 200);

    const completeRes = await request("/api/event/complete", {
      method: "POST",
      token: volunteer.token,
      body: { eventId, hoursContributed: 3 },
    });
    assert.equal(completeRes.status, 200);
    const pendingHourId = completeRes.data.pendingHours[0].id;

    // Volunteer cannot self-approve
    const selfApprove = await request(`/api/user/approve-hours/${volunteer.id}/${pendingHourId}`, {
      method: "PUT",
      token: volunteer.token,
    });
    assert.equal(selfApprove.status, 403);

    // Bystander (non-creator, non-admin) cannot approve
    const bystanderApprove = await request(`/api/user/approve-hours/${volunteer.id}/${pendingHourId}`, {
      method: "PUT",
      token: bystander.token,
    });
    assert.equal(bystanderApprove.status, 403);

    // Organizer can list pending hours for their event
    const orgQueue = await request("/api/user/pending-hours", {
      token: organizer.token,
    });
    assert.equal(orgQueue.status, 200);
    assert.ok(orgQueue.data.pendingHours.some((ph) => ph.id === pendingHourId));

    // Organizer approves once
    const orgApprove = await request(`/api/user/approve-hours/${volunteer.id}/${pendingHourId}`, {
      method: "PUT",
      token: organizer.token,
    });
    assert.equal(orgApprove.status, 200);
    assert.equal(orgApprove.data.user.volunteerHours, 3);
    assert.equal(orgApprove.data.user.points, 70); // 10 join + 3 * 20

    // Second approval attempt is rejected (no double points)
    const doubleApprove = await request(`/api/user/approve-hours/${volunteer.id}/${pendingHourId}`, {
      method: "PUT",
      token: organizer.token,
    });
    assert.equal(doubleApprove.status, 400);
  });

  it("enforces atomic seat capacity under concurrent joinEvent calls", async () => {
    const organizer = await registerTestUser("cap-org");
    const joiners = await Promise.all([
      registerTestUser("joiner-1"),
      registerTestUser("joiner-2"),
      registerTestUser("joiner-3"),
      registerTestUser("joiner-4"),
      registerTestUser("joiner-5"),
    ]);

    const evRes = await request("/api/event/create", {
      method: "POST",
      token: organizer.token,
      body: {
        title: "Limited Capacity Workshop",
        description: "Only 2 spots",
        category: "Education",
        date: new Date(Date.now() + 86400000).toISOString(),
        startTime: "02:00 PM",
        endTime: "04:00 PM",
        location: "Uttara",
        maxParticipants: 2,
      },
    });
    assert.equal(evRes.status, 201);
    const eventId = evRes.data.event.id;
    createdEventIds.push(eventId);

    const results = await Promise.all(
      joiners.map((u) =>
        request(`/api/event/join/${eventId}`, {
          method: "POST",
          token: u.token,
        })
      )
    );

    const succeeded = results.filter((r) => r.status === 200);
    const rejected = results.filter((r) => r.status === 400);
    assert.ok(succeeded.length <= 2, `At most 2 should succeed, got ${succeeded.length}`);
    assert.equal(succeeded.length + rejected.length, 5, "No 500 errors allowed under concurrency");

    const dbEvent = await prisma.event.findUnique({
      where: { id: eventId },
      include: { participants: { select: { id: true } } },
    });
    assert.ok(dbEvent.participants.length <= 2);
  });
});
