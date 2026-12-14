import type { DomainEvent } from "../../shared/DomainEvent";
import type MemberUuid from "../Member/MemberUuid";
import Member from "../Member/Member";
import type MemberRepository from "../Member/MemberRepository";
import type PassportRepository from "../../Passport/Passport/PassportRepository";
import MemberRegistrationToPassport from "../../contextmap/MemberRegistrationToPassport";
import MemberRegistered from "../events/MemberRegistered";

export default class MemberApplication {
    public constructor(
        private readonly members: MemberRepository,
        private readonly passports: PassportRepository,
    ) {}

    public register(uuid: MemberUuid, firstName: string, lastName: string): DomainEvent[] {
        if (this.members.findByUuid(uuid)) {
            throw new RangeError("Member is already registered");
        }
        const member = new Member(uuid, firstName, lastName);
        this.members.save(member);

        const events = member.pullEvents();
        const registration = events.find((event): event is MemberRegistered => event instanceof MemberRegistered);
        const passportEvents: DomainEvent[] = [];
        if (registration && !this.passports.findByMemberUuid(registration.memberUuid)) {
            const passport = MemberRegistrationToPassport.translate(registration);
            this.passports.save(passport);
            passportEvents.push(...passport.pullEvents());
        }
        return [...events, ...passportEvents];
    }

    public addBooking(
        uuid: MemberUuid,
        year: number,
        month: number,
        day: number,
        hour: number,
        minute: number,
    ): DomainEvent[] {
        const member = this.requireMember(uuid);
        member.AddBooking(year, month, day, hour, minute);
        this.members.save(member);
        return member.pullEvents();
    }

    public addTickets(uuid: MemberUuid, quantity: number): DomainEvent[] {
        const member = this.requireMember(uuid);
        member.AddTicket(quantity);
        this.members.save(member);
        return member.pullEvents();
    }

    public composeTicket(uuid: MemberUuid): DomainEvent[] {
        const member = this.requireMember(uuid);
        member.ComposeTicket();
        this.members.save(member);
        return member.pullEvents();
    }

    private requireMember(uuid: MemberUuid): Member {
        const member = this.members.findByUuid(uuid);
        if (!member) {
            throw new RangeError("Member was not found");
        }
        return member;
    }
}