import MemberRegistered from "../Member/events/MemberRegistered";
import Passport from "../Passport/Passport/Passport";
import PassportUuid from "../Passport/Passport/PassportUuid";

export default class MemberRegistrationToPassport {
    public static translate(event: MemberRegistered): Passport {
        return new Passport(PassportUuid.generate(), event.memberUuid);
    }
}