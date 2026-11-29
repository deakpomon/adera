type ConfirmationEmailProps = {
    fullName: string;
    referenceId: string;
    category: string;
    color?: string | null;
    fabric?: string | null;
    occasion?: string | null;
    neededBy?: string | null;
    flexibleDate: boolean;
};

function escapeHtml(value: string) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export function customRequestConfirmation({
    fullName,
    referenceId,
    category,
    color,
    fabric,
    occasion,
    neededBy,
    flexibleDate,
}: ConfirmationEmailProps) {

    const firstName = fullName.trim().split(/\s+/)[0];

    const details = [
        ["Category", category],
        ["Preferred color", color],
        ["Fabric preference", fabric],
        ["Occasion", occasion],
        ["Delivery preference", flexibleDate ? "Flexible" : neededBy],
    ];

    const detailsHtml = details
        .filter(([, value]) => value)
        .map(([label, value]) => `
            <tr>
                <td style="padding:10px 0;color:#8A817B;font-size:13px;">
                    ${escapeHtml(label!)}
                </td>
                <td style="padding:10px 0;color:#241F1C;font-size:13px;text-align:right;">
                    ${escapeHtml(value!)}
                </td>
            </tr>
        `).join("");

    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>

    <body style="margin:0;padding:20px;background-color:#EEE8E1;font-family:Arial,sans-serif;color:#241F1C;">

        <div style="max-width:600px;margin:0 auto;background-color:#F7F4EF;">

            <!-- Brand Header -->
            <div style="padding:40px 20px;text-align:center;border-bottom:1px solid #D8C7BE;">

                <h1 style="margin:0;color:#6E1F2A;font-size:36px;font-weight:400;letter-spacing:6px;">
                    adéra
                </h1>

                <p style="font-size:10px;letter-spacing:3px;color:#8A817B;">
                    YOUR VISION, MADE TO WEAR.
                </p>

            </div>

            <!-- Main Content -->
            <div style="padding:40px 30px;">

                <p style="text-align:center;color:#6E1F2A;font-size:10px;letter-spacing:3px;">
                    THE ADÉRA COLLECTIVE
                </p>

                <h2 style="text-align:center;font-size:30px;font-weight:400;margin:20px 0 35px;">
                    Your vision starts here.
                </h2>

                <p style="font-size:14px;line-height:1.8;">
                    Hello ${escapeHtml(firstName)},
                </p>

                <p style="font-size:14px;line-height:1.8;">
                    Thank you for trusting adéra with your vision.
                    Your custom design request has been received,
                    and we're excited to bring it to life.
                </p>

                <!-- Request Reference -->
                <div style="background-color:#EEE8E1;padding:30px 15px;text-align:center;margin:30px 0;">

                    <p style="font-size:10px;letter-spacing:2px;color:#8A817B;">
                        YOUR REQUEST REFERENCE
                    </p>

                    <p style="font-size:24px;letter-spacing:3px;color:#6E1F2A;margin:15px 0;">
                        ${escapeHtml(referenceId)}
                    </p>

                    <p style="font-size:11px;color:#8A817B;">
                        Please keep this reference for future correspondence.
                    </p>

                </div>

                <!-- Design Summary -->
                <p style="font-size:11px;letter-spacing:2px;">
                    YOUR DESIGN AT A GLANCE
                </p>

                <table style="width:100%;border-collapse:collapse;margin-bottom:30px;">
                    ${detailsHtml}
                </table>

                <!-- Next Steps -->
                <div style="border-top:1px solid #D8C7BE;padding-top:25px;">

                    <p style="color:#6E1F2A;font-size:11px;letter-spacing:2px;">
                        WHAT HAPPENS NEXT?
                    </p>

                    <p style="font-size:14px;line-height:1.8;">
                        Our team will carefully review your inspiration,
                        fabric preferences and design details.
                    </p>

                    <p style="font-size:14px;line-height:1.8;color:#6E1F2A;font-weight:500;">
                        Expect an update within 1-3 business days.
                    </p>

                    <p style="font-size:14px;line-height:1.8;">
                        If you have any questions or would like to share
                        additional details, simply reply to this email.
                    </p>

                </div>

                <p style="font-size:14px;line-height:1.8;margin-top:30px;">
                    With love,<br>
                    <span style="color:#6E1F2A;">The adéra team</span>
                </p>

            </div>

            <!-- Footer -->
            <div style="border-top:1px solid #D8C7BE;padding:25px;text-align:center;">

                <p style="font-size:12px;color:#8A817B;font-style:italic;">
                    Your vision, made to wear.
                </p>

                <p style="font-size:10px;color:#8A817B;">
                    &copy; ${new Date().getFullYear()} adéra
                </p>

            </div>

        </div>

    </body>
    </html>
    `;
}