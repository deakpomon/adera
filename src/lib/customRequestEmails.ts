import "server-only";
import { resend } from "@/lib/resend";
import { customRequestConfirmation } from "@/emails/customRequestConfirmation";
import { customRequestNotification } from "@/emails/customRequestNotification";

type CustomRequestEmailData = {
    referenceId: string;
    fullName: string;
    email: string;
    country: string;
    category: string;
    color?: string | null;
    fabric?: string | null;
    description: string;
    occasion?: string | null;
    neededBy?: string | null;
    flexibleDate: boolean;
    additionalNotes?: string | null;
    imageCount: number;
};

export async function sendCustomRequestEmails(
    request: CustomRequestEmailData
) {
    const from = process.env.ADERA_FROM_EMAIL;
    const adminEmail = process.env.ADERA_ADMIN_EMAIL;
    const testMode = process.env.ADERA_EMAIL_TEST_MODE !== "false";

    if (!from || !adminEmail) {
        throw new Error("Missing email configuration.");
    }

    const sendEmail = async (
        options: Parameters<typeof resend.emails.send>[0]
    ) => {
        const { data, error } = await resend.emails.send(options);

        if (error) {
            throw new Error(error.message);
        }

        return data;
    };

    const results = await Promise.allSettled([
        // Customer confirmation
        sendEmail({
            from,
            to: testMode ? adminEmail : request.email,
            replyTo: adminEmail,
            subject: `${testMode ? "[TEST] " : ""}Your custom request has been received | adéra`,
            html: customRequestConfirmation(request),
        }),

        // Internal notification
        sendEmail({
            from,
            to: adminEmail,
            subject: `${testMode ? "[TEST] " : ""}New custom request | ${request.referenceId}`,
            html: customRequestNotification(request),
        }),
    ]);

    const customerEmailSent = results[0].status === "fulfilled";
    const adminEmailSent = results[1].status === "fulfilled";

    if (!customerEmailSent) {
        console.error(
            "Customer confirmation email failed:",
            request.referenceId
        );
    }

    if (!adminEmailSent) {
        console.error(
            "Internal notification email failed:",
            request.referenceId
        );
    }

    return {
        customerEmailSent,
        adminEmailSent,
    };
}