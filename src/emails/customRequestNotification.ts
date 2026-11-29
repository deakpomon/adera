type NotificationEmailProps = {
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

function escapeHtml(value: string) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export function customRequestNotification({
    referenceId,
    fullName,
    email,
    country,
    category,
    color,
    fabric,
    description,
    occasion,
    neededBy,
    flexibleDate,
    additionalNotes,
    imageCount,
}: NotificationEmailProps) {

    const customerDetails = [
        ["Full name", fullName],
        ["Email", email],
        ["Country", country],
    ];

    const designDetails = [
        ["Category", category],
        ["Preferred color", color],
        ["Fabric preference", fabric],
        ["Occasion", occasion],
        ["Delivery preference", flexibleDate ? "Flexible" : neededBy],
        ["Inspiration images", `${imageCount} uploaded`],
    ];

    function renderDetails(
        details: (string | null | undefined)[][]
    ) {
        return details.map(([label, value]) => `
            <tr>
                <td style="padding:10px 0;color:#8A817B;font-size:13px;">
                    ${escapeHtml(label || "")}
                </td>
                <td style="padding:10px 0;color:#241F1C;font-size:13px;text-align:right;overflow-wrap:anywhere;">
                    ${escapeHtml(value || "Not specified")}
                </td>
            </tr>
        `).join("");
    }

    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>

    <body style="margin:0;padding:20px;background-color:#EEE8E1;font-family:Arial,sans-serif;color:#241F1C;">

        <div style="max-width:600px;margin:0 auto;background-color:#F7F4EF;">

            <!-- Header -->
            <div style="background-color:#6E1F2A;padding:30px;text-align:center;">

                <h1 style="margin:0;color:#F7F4EF;font-size:32px;font-weight:400;letter-spacing:6px;">
                    adéra
                </h1>

                <p style="color:#F7F4EF;font-size:10px;letter-spacing:2px;">
                    THE ADÉRA COLLECTIVE
                </p>

                <p style="color:#F7F4EF;font-size:10px;letter-spacing:2px;">
                    INTERNAL NOTIFICATION
                </p>

            </div>

            <div style="padding:35px 30px;">

                <h2 style="font-size:26px;font-weight:400;">
                    A new custom request is in.
                </h2>

                <p style="font-size:14px;line-height:1.8;color:#8A817B;">
                    A customer has submitted a custom design request
                    that requires your review.
                </p>

                <!-- Request Reference -->
                <div style="background-color:#EEE8E1;padding:25px;margin:25px 0;">

                    <p style="font-size:10px;letter-spacing:2px;color:#8A817B;">
                        REQUEST REFERENCE
                    </p>

                    <p style="font-size:24px;color:#6E1F2A;letter-spacing:2px;">
                        ${escapeHtml(referenceId)}
                    </p>

                    <p style="font-size:11px;color:#6E1F2A;">
                        STATUS: PENDING REVIEW
                    </p>

                </div>

                <!-- Customer Information -->
                <p style="font-size:11px;letter-spacing:2px;color:#6E1F2A;">
                    CUSTOMER INFORMATION
                </p>

                <table style="width:100%;border-collapse:collapse;margin-bottom:25px;">
                    ${renderDetails(customerDetails)}
                </table>

                <!-- Design Information -->
                <div style="border-top:1px solid #D8C7BE;padding-top:20px;">

                    <p style="font-size:11px;letter-spacing:2px;color:#6E1F2A;">
                        DESIGN INFORMATION
                    </p>

                    <table style="width:100%;border-collapse:collapse;margin-bottom:25px;">
                        ${renderDetails(designDetails)}
                    </table>

                </div>

                <!-- Design Description -->
                <div style="border-top:1px solid #D8C7BE;padding-top:20px;">

                    <p style="font-size:11px;letter-spacing:2px;color:#6E1F2A;">
                        DESIGN DESCRIPTION
                    </p>

                    <p style="font-size:14px;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere;">
                        ${escapeHtml(description)}
                    </p>

                    <p style="font-size:11px;letter-spacing:2px;color:#6E1F2A;">
                        ADDITIONAL NOTES
                    </p>

                    <p style="font-size:14px;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere;">
                        ${escapeHtml(additionalNotes || "No additional notes.")}
                    </p>

                </div>

                <!-- Action Required -->
                <div style="background-color:#EEE8E1;padding:25px;margin-top:30px;">

                    <p style="font-size:11px;letter-spacing:2px;color:#6E1F2A;">
                        ACTION REQUIRED
                    </p>

                    <p style="font-size:14px;line-height:1.8;">
                        Review the customer's request and provide an
                        update within 1-3 business days.
                    </p>

                </div>

            </div>

            <!-- Footer -->
            <div style="border-top:1px solid #D8C7BE;padding:25px;text-align:center;">

                <p style="font-size:10px;color:#8A817B;">
                    &copy; ${new Date().getFullYear()} adéra
                </p>

            </div>

        </div>

    </body>
    </html>
    `;
}