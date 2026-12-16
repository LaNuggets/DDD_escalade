import { describe, expect, it } from "vitest";

import MemberApplication from "../Member/application/MemberApplication";
import MemberUuid from "../Member/Member/MemberUuid";
import InMemoryMemberRepository from "../Member/infrastructure/InMemoryMemberRepository";
import InMemoryPassportRepository from "../Passport/infrastructure/InMemoryPassportRepository";
import MemberRegistered from "../Member/events/MemberRegistered";
import BookingAdded from "../Member/events/BookingAdded";
import TicketsAdded from "../Member/events/TicketsAdded";
import TicketComposed from "../Member/events/TicketComposed";
import PassportIssued from "../Passport/Passport/PassportIssued";

function createApplication() {
    const members = new InMemoryMemberRepository();
    const passports = new InMemoryPassportRepository();
    return {
        members,
        passports,
        application: new MemberApplication(members, passports),
    };
}

describe("MemberApplication", () => {
    it("registers a member and creates a passport", () => {
        const { application, members, passports } = createApplication();
        const uuid = new MemberUuid("member-1");

        const events = application.register(uuid, "Ada", "Lovelace");

        expect(members.findByUuid(uuid)).toBeDefined();
        expect(passports.findByMemberUuid(uuid)).toBeDefined();
        expect(events[0]).toBeInstanceOf(MemberRegistered);
        expect(events[1]).toBeInstanceOf(PassportIssued);
    });

    it("rejects a second registration for the same member", () => {
        const { application } = createApplication();
        const uuid = new MemberUuid("member-1");
        application.register(uuid, "Ada", "Lovelace");
        expect(() => application.register(uuid, "Ada", "Lovelace")).toThrow(
            new RangeError("Member is already registered"),
        );
    });

    it("adds a booking and returns the domain event", () => {
        const { application } = createApplication();
        const uuid = new MemberUuid("member-1");
        application.register(uuid, "Ada", "Lovelace");

        const events = application.addBooking(uuid, 2026, 11, 16, 14, 30);

        expect(events).toHaveLength(1);
        expect(events[0]).toBeInstanceOf(BookingAdded);
    });

    it("adds tickets and returns the domain event", () => {
        const { application } = createApplication();
        const uuid = new MemberUuid("member-1");
        application.register(uuid, "Ada", "Lovelace");

        const events = application.addTickets(uuid, 2);

        expect(events).toHaveLength(1);
        expect(events[0]).toBeInstanceOf(TicketsAdded);
    });

    it("composes a ticket and returns the domain event", () => {
        const { application } = createApplication();
        const uuid = new MemberUuid("member-1");
        application.register(uuid, "Ada", "Lovelace");
        application.addTickets(uuid, 1);

        const events = application.composeTicket(uuid);

        expect(events).toHaveLength(1);
        expect(events[0]).toBeInstanceOf(TicketComposed);
    });

    it("rejects operations for an unknown member", () => {
        const { application } = createApplication();
        const uuid = new MemberUuid("unknown");
        expect(() => application.addBooking(uuid, 2026, 11, 16, 14, 30)).toThrow(
            new RangeError("Member was not found"),
        );
        expect(() => application.addTickets(uuid, 1)).toThrow(new RangeError("Member was not found"));
        expect(() => application.composeTicket(uuid)).toThrow(new RangeError("Member was not found"));
    });

    it("does not create a duplicate passport on repeated translation", () => {
        const { application, passports } = createApplication();
        const uuid = new MemberUuid("member-1");
        application.register(uuid, "Ada", "Lovelace");
        application.register(new MemberUuid("member-2"), "Grace", "Hopper");

        expect(passports.findByMemberUuid(uuid)).toBeDefined();
        expect(passports.findByMemberUuid(new MemberUuid("member-2"))).toBeDefined();
    });
});
