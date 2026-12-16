import { describe, expect, it } from "vitest";

import MemberUuid from "../Member/Member/MemberUuid";
import Member from "../Member/Member/Member";
import BookingUuid from "../Member/Booking/BookingUuid";
import MemberBooking from "../Member/Booking/Booking";
import TicketUuid from "../Member/Ticket/TicketUuid";
import Ticket from "../Member/Ticket/Ticket";
import { TicketType } from "../Member/Ticket/TicketType";
import Salle from "../Member/Salle";
import InMemoryMemberRepository from "../Member/infrastructure/InMemoryMemberRepository";
import MemberRegistered from "../Member/events/MemberRegistered";
import BookingAdded from "../Member/events/BookingAdded";
import TicketsAdded from "../Member/events/TicketsAdded";
import TicketComposed from "../Member/events/TicketComposed";

import PassportUuid from "../Passport/Passport/PassportUuid";
import Passport from "../Passport/Passport/Passport";
import PassportIssued from "../Passport/Passport/PassportIssued";
import PassportBookingUuid from "../Passport/Booking/BookingUuid";
import PassportBooking from "../Passport/Booking/Booking";
import ExamenUuid from "../Passport/Examen/ExamenUuid";
import Examen from "../Passport/Examen/Examen";
import InstructorUuid from "../Passport/Instructor/InstructorUuid";
import InstructorName from "../Passport/Instructor/InstructorName";
import Instructor from "../Passport/Instructor/Instructor";
import InMemoryPassportRepository from "../Passport/infrastructure/InMemoryPassportRepository";

import PathUuid from "../Path/Path/PathUuid";
import Path from "../Path/Path/Path";
import { Valuation } from "../Path/Valuation";
import RopeUuid from "../Path/Rope/RopeUuid";
import Rope from "../Path/Rope/Rope";
import SectorUuid from "../Path/Sector/SectorUuid";
import { Sector } from "../Path/Sector/Sector";
import WallUuid from "../Path/Wall/WallUuid";
import { Wall } from "../Path/Wall/Wall";
import BoulderUuid from "../Path/Boulder/BoulderUuid";
import { Boulder } from "../Path/Boulder/Boulder";
import OpenerUuid from "../Path/Opener/OpenerUuid";
import { Opener } from "../Path/Opener/Opener";
import { Age } from "../shared/Age";
import { Month } from "../shared/Month";
import MemberRegistrationToPassport from "../contextmap/MemberRegistrationToPassport";

describe("identifiers", () => {
    const uuidTypes = [
        MemberUuid,
        BookingUuid,
        TicketUuid,
        PassportUuid,
        PassportBookingUuid,
        ExamenUuid,
        InstructorUuid,
        PathUuid,
        RopeUuid,
        SectorUuid,
        WallUuid,
        BoulderUuid,
        OpenerUuid,
    ];

    it.each(uuidTypes)("$name rejects an empty value and supports equality", (UuidType: any) => {
        expect(() => new UuidType("")).toThrow(TypeError);
        const first = UuidType.generate();
        const second = new UuidType(first.value ?? first.uuid);
        expect(first.equals(second)).toBe(true);
    });
});

describe("shared and path value objects", () => {
    it("creates and compares ages", () => {
        expect(() => Age.create(null, null)).toThrow(TypeError);
        expect(() => Age.create(-1, null)).toThrow(RangeError);
        expect(() => Age.create(null, -1)).toThrow(RangeError);
        expect(Age.create(2, null).equals(Age.create(2, null))).toBe(true);
        expect(Age.create(null, 12.5).hourCount()).toBe(12.5);
    });

    describe("règles métier de l'escalade", () => {
        it("permet une entrée unique ou une carte de 10 entrées", () => {
            const single = new Ticket(new TicketUuid("single"), TicketType.SingleEntry);
            const card = new Ticket(new TicketUuid("card"), TicketType.TenEntryCard);

            expect(single.entriesRemaining()).toBe(1);
            expect(card.entriesRemaining()).toBe(10);
            expect(single.consumeEntry()).toBe(true);
            expect(single.consumeEntry()).toBe(false);
            expect(card.consumeEntry()).toBe(true);
            expect(card.entriesRemaining()).toBe(9);
        });

        it("démonte un secteur toutes les six semaines", () => {
            const dismantledAt = new Date(2026, 0, 1);
            const sector = new Sector(new SectorUuid("sector-1"), dismantledAt);

            expect(sector.mustBeDismantledAt(new Date(2026, 1, 11))).toBe(false);
            expect(sector.mustBeDismantledAt(new Date(2026, 1, 12))).toBe(true);

            sector.dismantle(new Date(2026, 1, 12));
            expect(sector.lastDismantledAt()).toEqual(new Date(2026, 1, 12));
            expect(sector.mustBeDismantledAt(new Date(2026, 2, 25))).toBe(false);
        });

        it("demande une réservation sur les créneaux concernés", () => {
            const memberUuid = new MemberUuid("member-1");
            const booking = new PassportBooking(
                new PassportBookingUuid("booking-1"),
                new Date(2026, 11, 16),
                18,
                memberUuid,
                true,
            );
            expect(booking.reservationRequired()).toBe(true);
        });

        it("permet une réservation en ligne", () => {
            const booking = new PassportBooking(
                new PassportBookingUuid("booking-1"),
                new Date(2026, 11, 16),
                18,
                new MemberUuid("member-1"),
                true,
                true,
            );
            expect(booking.isOnline()).toBe(true);
        });

        it("attribue un passeport après la réussite d'un examen", () => {
            const memberUuid = new MemberUuid("member-1");
            const examen = new Examen(
                new ExamenUuid("examen-1"),
                new InstructorUuid("instructor-1"),
                memberUuid,
            );

            expect(examen.isPassed()).toBe(false);
            examen.pass();
            expect(examen.isPassed()).toBe(true);
            const passport = new Passport(new PassportUuid("passport-1"), memberUuid);
            expect(examen.memberUuid()).toBe(passport.memberUuid());
        });

        it("limite les cotations des voies de 4a à 8a", () => {
            expect(new Valuation("4a").value).toBe("4a");
            expect(new Valuation("8a").value).toBe("8a");
            expect(() => new Valuation("3c")).toThrow(TypeError);
            expect(() => new Valuation("9a")).toThrow(TypeError);
        });

        it("refuse les entrées au-delà du maximum de grimpeurs", () => {
            const salle = new Salle(2);
            expect(salle.enter()).toBe(true);
            expect(salle.enter()).toBe(true);
            expect(salle.enter()).toBe(false);
            expect(salle.climbersCount()).toBe(2);
            expect(salle.leave()).toBe(true);
            expect(salle.climbersCount()).toBe(1);
            expect(() => new Salle(-1)).toThrow(RangeError);
        });

        it("restreint une voie aux titulaires d'un passeport", () => {
            const path = new Path(
                new PathUuid("path-1"),
                new Valuation("6a"),
                "rouge",
                new Date(2026, 11, 16),
                true,
            );
            expect(path.passportRequired()).toBe(true);
        });

        it("associe à une voie sa couleur, sa cotation et sa date d'ouverture", () => {
            const openingDate = new Date(2026, 11, 16);
            const path = new Path(
                new PathUuid("path-1"),
                new Valuation("7b"),
                "bleue",
                openingDate,
                false,
            );

            expect(path.valuation().value).toBe("7b");
            expect(path.color()).toBe("bleue");
            expect(path.openingDate()).toEqual(openingDate);
        });
    });

    it("validates valuation, instructor name, and month", () => {
        expect(() => new Valuation("")).toThrow(TypeError);
        expect(new Valuation(" 6a ").equals(new Valuation("6a"))).toBe(true);
        expect(() => new InstructorName("")).toThrow(TypeError);
        expect(new InstructorName(" Alex ").equals(new InstructorName("Alex"))).toBe(true);
        expect(Month.January).toBe(0);
        expect(Month.December).toBe(11);
    });

    it("creates rope with age and validates inputs", () => {
        const age = Age.create(2, null);
        const rope = Rope.create(Month.March, age);
        expect(rope.lastCheckedMonth()).toBe(Month.March);
        expect(rope.ropeAge()).toBe(age);
        expect(rope.damaged()).toBe(false);
        expect(() => Rope.create(99 as Month, age)).toThrow(RangeError);
        expect(() => Rope.create(Month.March, {} as Age)).toThrow(TypeError);
    });

    it("creates and compares path entities", () => {
        const path = new Path(new (PathUuid)("path-1"), new Valuation("5b"));
        expect(path.valuation().value).toBe("5b");
        expect(path.equals(new Path(new (PathUuid)("path-1"), new Valuation("7a")))).toBe(true);
        expect(() => new Path({} as PathUuid, new Valuation("5b"))).toThrow(TypeError);

        const sector = new Sector(new (SectorUuid)("sector-1"));
        expect(sector.equals(new Sector(new (SectorUuid)("sector-1")))).toBe(true);
        const wall = new Wall(new (WallUuid)("wall-1"));
        expect(wall.equals(new Wall(new (WallUuid)("wall-1")))).toBe(true);
        const boulder = new Boulder(new (BoulderUuid)("boulder-1"));
        expect(boulder.equals(new Boulder(new (BoulderUuid)("boulder-1")))).toBe(true);
        const opener = new Opener(new (OpenerUuid)("opener-1"));
        expect(opener.equals(new Opener(new (OpenerUuid)("opener-1")))).toBe(true);
    });
});

describe("member domain", () => {
    it("registers a member and trims its name", () => {
        const member = new Member(new MemberUuid("member-1"), "  Ada ", " Lovelace ");
        expect(member.uuid().uuid).toBe("member-1");
        expect(member.name()).toEqual({ firstName: "Ada", lastName: "Lovelace" });
        expect(member.events()[0]).toBeInstanceOf(MemberRegistered);
        expect(member.pullEvents()).toHaveLength(1);
        expect(member.events()).toHaveLength(0);
    });

    it("rejects invalid member identifiers and names", () => {
        expect(() => new Member({} as MemberUuid, "Ada", "Lovelace")).toThrow(TypeError);
        expect(() => new Member(new MemberUuid("member-1"), " ", "Lovelace")).toThrow(TypeError);
    });

    it("adds a booking and records an event", () => {
        const member = new Member(new MemberUuid("member-1"), "Ada", "Lovelace");
        member.pullEvents();
        member.AddBooking(2026, 11, 16, 14, 30);
        expect(member.bookingsList()).toHaveLength(1);
        expect(member.bookingsList()[0].date()).toEqual(new Date(2026, 11, 16, 14, 30));
        expect(member.pullEvents()[0]).toBeInstanceOf(BookingAdded);
    });

    it("adds tickets and rejects negative or fractional quantities", () => {
        const member = new Member(new MemberUuid("member-1"), "Ada", "Lovelace");
        member.pullEvents();
        expect(() => member.AddTicket(-1)).toThrow(RangeError);
        expect(() => member.AddTicket(1.5)).toThrow(RangeError);
        member.AddTicket(2);
        expect(member.ticketsList()).toHaveLength(2);
        expect(member.pullEvents()[0]).toBeInstanceOf(TicketsAdded);
        member.AddTicket(0);
        expect(member.pullEvents()).toHaveLength(0);
    });

    it("composes one available, non-expired ticket", () => {
        const member = new Member(new MemberUuid("member-1"), "Ada", "Lovelace");
        member.pullEvents();
        member.AddTicket(1);
        member.pullEvents();
        member.ComposeTicket();
        expect(member.ticketsList()[0].isComposed()).toBe(true);
        expect(member.pullEvents()[0]).toBeInstanceOf(TicketComposed);
    });

    it("saves and retrieves members in memory", () => {
        const repository = new InMemoryMemberRepository();
        const member = new Member(new MemberUuid("member-1"), "Ada", "Lovelace");
        repository.save(member);
        expect(repository.findByUuid(new MemberUuid("member-1"))).toBe(member);
        expect(repository.findByUuid(new MemberUuid("unknown"))).toBeUndefined();
    });

    it("copies entity and event date values", () => {
        const bookingDate = new Date(2026, 0, 10);
        const booking = new MemberBooking(new BookingUuid("booking-1"), bookingDate);
        bookingDate.setFullYear(2030);
        expect(booking.date().getFullYear()).toBe(2026);
        const copiedDate = new Date(2026, 0, 10);
        const event = new BookingAdded(new MemberUuid("member-1"), new BookingUuid("booking-1"), copiedDate);
        copiedDate.setFullYear(2030);
        expect(event.bookingDate.getFullYear()).toBe(2026);
    });

    it("composes and expires tickets according to their limit", () => {
        const ticket = new Ticket(new TicketUuid("ticket-1"));
        const beforeLimit = new Date(ticket.purchaseDate().getTime());
        expect(ticket.compose(beforeLimit)).toBe(true);
        expect(ticket.isComposed()).toBe(true);
        expect(ticket.compose(beforeLimit)).toBe(false);

        const expiredTicket = new Ticket(new TicketUuid("ticket-2"));
        const afterLimit = new Date(expiredTicket.expirationDate().getTime() + 1);
        expect(expiredTicket.compose(afterLimit)).toBe(false);
        expect(expiredTicket.isExpired()).toBe(true);
    });
});

describe("passport domain and context mapping", () => {
    it("creates a passport and records its issuance event", () => {
        const passport = new Passport(new PassportUuid("passport-1"), new MemberUuid("member-1"));
        expect(passport.passportUuid().uuid).toBe("passport-1");
        expect(passport.memberUuid().uuid).toBe("member-1");
        expect(passport.events()[0]).toBeInstanceOf(PassportIssued);
        expect(passport.pullEvents()).toHaveLength(1);
        expect(passport.equals(new Passport(new PassportUuid("passport-1"), new MemberUuid("member-2")))).toBe(true);
    });

    it("saves and retrieves passports by member", () => {
        const repository = new InMemoryPassportRepository();
        const passport = new Passport(new PassportUuid("passport-1"), new MemberUuid("member-1"));
        repository.save(passport);
        expect(repository.findByMemberUuid(new MemberUuid("member-1"))).toBe(passport);
        expect(repository.findByMemberUuid(new MemberUuid("unknown"))).toBeUndefined();
    });

    it("creates passport bookings, exams, and instructor entities", () => {
        const memberUuid = new MemberUuid("member-1");
        const booking = new PassportBooking(
            new PassportBookingUuid("booking-1"),
            new Date(2026, 11, 16),
            15,
            memberUuid,
        );
        expect(booking.hour()).toBe(15);
        expect(booking.memberUuid()).toBe(memberUuid);
        expect(() => new PassportBooking(new PassportBookingUuid("booking-2"), new Date("bad"), 15, memberUuid)).toThrow(TypeError);
        expect(() => new PassportBooking(new PassportBookingUuid("booking-2"), new Date(), 24, memberUuid)).toThrow(RangeError);

        const instructorUuid = new InstructorUuid("instructor-1");
        const instructor = new Instructor(instructorUuid, new InstructorName("Alex"));
        expect(instructor.name().name).toBe("Alex");
        const examen = new Examen(new ExamenUuid("examen-1"), instructorUuid, memberUuid);
        expect(examen.memberUuid()).toBe(memberUuid);
        expect(examen.instructorUuid()).toBe(instructorUuid);
    });

    it("maps a member registration event to a passport", () => {
        const memberUuid = new MemberUuid("member-1");
        const passport = MemberRegistrationToPassport.translate(new MemberRegistered(memberUuid));
        expect(passport.memberUuid()).toBe(memberUuid);
        expect(passport.events()[0]).toBeInstanceOf(PassportIssued);
    });
});
