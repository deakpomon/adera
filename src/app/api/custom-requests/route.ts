import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { sendCustomRequestEmails } from "@/lib/customRequestEmails";

export async function POST(request: Request) {
    try {
        const formData = await request.formData();

        const fullName = formData.get("fullName");
        const email = formData.get("email");
        const country = formData.get("country");

        const category = formData.get("category");
        const color = formData.get("color");
        const fabric = formData.get("fabric");
        const description = formData.get("description");

        const occasion = formData.get("occasion");
        const neededBy = formData.get("neededBy");
        const flexibleDateValue = formData.get("flexibleDate");
        const flexibleDate = flexibleDateValue === "true";
        const additionalNotes = formData.get("additionalNotes");

        const images = formData.getAll("images");

        // Validate required fields
        if (
            typeof fullName !== "string" ||
            !fullName.trim() ||
            typeof email !== "string" ||
            !email.trim() ||
            typeof country !== "string" ||
            !country.trim() ||
            typeof category !== "string" ||
            !category.trim() ||
            typeof description !== "string" ||
            !description.trim()
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please complete all required fields.",
                },
                { status: 400 }
            );
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please enter a valid email address.",
                },
                { status: 400 }
            );
        }

        // Validate delivery preference
        if (
            (flexibleDateValue !== "true" &&
                flexibleDateValue !== "false") ||
            (
                !flexibleDate &&
                (
                    typeof neededBy !== "string" ||
                    !/^\d{4}-\d{2}-\d{2}$/.test(neededBy) ||
                    !Number.isFinite(Date.parse(neededBy)) ||
                    neededBy < new Date().toISOString().slice(0, 10)
                )
            )
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please provide a valid delivery preference.",
                },
                { status: 400 }
            );
        }

        // Validate optional text fields
        const optionalFields = [color, fabric, occasion, additionalNotes];

        if (
            optionalFields.some(
                (field) =>
                    field !== undefined &&
                    field !== null &&
                    typeof field !== "string"
            )
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid optional field values.",
                },
                { status: 400 }
            );
        }

        // Validate inspiration images
        const MAX_IMAGES = 5;
        const MAX_FILE_SIZE = 5 * 1024 * 1024;

        const ALLOWED_TYPES = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (images.length > MAX_IMAGES) {
            return NextResponse.json(
                {
                    success: false,
                    message: "You can upload a maximum of 5 images.",
                },
                { status: 400 }
            );
        }

        const validatedImages: File[] = [];

        for (const image of images) {
            if (!(image instanceof File)) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Invalid image upload.",
                    },
                    { status: 400 }
                );
            }

            if (!ALLOWED_TYPES.includes(image.type)) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Only JPG, PNG and WEBP images are allowed.",
                    },
                    { status: 400 }
                );
            }

            if (image.size === 0 || image.size > MAX_FILE_SIZE) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Each image must be non-empty and no larger than 5 MB.",
                    },
                    { status: 400 }
                );
            }

            validatedImages.push(image);
        }

        // Upload inspiration images to Supabase Storage
        const imagePaths: string[] = [];
        const uploadFolder = crypto.randomUUID();

        const extensions: Record<string, string> = {
            "image/jpeg": "jpg",
            "image/png": "png",
            "image/webp": "webp",
        };

        for (const image of validatedImages) {
            const extension = extensions[image.type];
            const filePath = `${uploadFolder}/${crypto.randomUUID()}.${extension}`;

            const { error: uploadError } = await supabaseAdmin.storage
                .from("custom-inspirations")
                .upload(filePath, image, {
                    contentType: image.type,
                    upsert: false,
                });

            if (uploadError) {
                console.error("Image upload failed:", uploadError);

                if (imagePaths.length > 0) {
                    const { error: cleanupError } = await supabaseAdmin.storage
                        .from("custom-inspirations")
                        .remove(imagePaths);

                    if (cleanupError) {
                        console.error("Image cleanup failed:", cleanupError);
                    }
                }

                return NextResponse.json(
                    {
                        success: false,
                        message: "Unable to upload inspiration images.",
                    },
                    { status: 500 }
                );
            }

            imagePaths.push(filePath);
        }

        // Save the validated request to Supabase
        const { data, error } = await supabaseAdmin
            .from("custom_requests")
            .insert({
                full_name: fullName.trim(),
                email: email.trim().toLowerCase(),
                country: country.trim(),

                category: category.trim(),
                color: typeof color === "string" ? color.trim() || null : null,
                fabric: typeof fabric === "string" ? fabric.trim() || null : null,
                description: description.trim(),

                occasion: typeof occasion === "string" ? occasion.trim() || null : null,
                needed_by: flexibleDate ? null : neededBy,
                flexible_date: flexibleDate,
                additional_notes: typeof additionalNotes === "string"
                    ? additionalNotes.trim() || null
                    : null,


                image_paths: imagePaths,
                status: "pending",
            })
            .select("id, reference_id")
            .single();

        if (error) {
            console.error("Database insertion failed:", error);
            if (imagePaths.length > 0) {
                const { error: cleanupError } = await supabaseAdmin.storage
                    .from("custom-inspirations")
                    .remove(imagePaths);

                if (cleanupError) {
                    console.error("Image cleanup failed:", cleanupError);
                }
            }

            return NextResponse.json(
                {
                    success: false,
                    message: "Unable to save the custom request.",
                },
                { status: 500 }
            );
        }

        // Send custom request emails
        try {
            const emailResults = await sendCustomRequestEmails({
                referenceId: data.reference_id,
                fullName: fullName.trim(),
                email: email.trim().toLowerCase(),
                country: country.trim(),
                category: category.trim(),
                color: typeof color === "string" ? color.trim() : null,
                fabric: typeof fabric === "string" ? fabric.trim() : null,
                description: description.trim(),
                occasion: typeof occasion === "string" ? occasion.trim() : null,
                neededBy: flexibleDate ? null : String(neededBy),
                flexibleDate,
                additionalNotes:
                    typeof additionalNotes === "string"
                        ? additionalNotes.trim()
                        : null,
                imageCount: imagePaths.length,
            });

            console.log("Email results:", emailResults);

        } catch {
            console.error(
                "Unable to process custom request emails:",
                data.reference_id
            );
        }

        return NextResponse.json({
            success: true,
            message: "Custom request saved successfully.",
            requestId: data.id,
            referenceId: data.reference_id,
        });

    } catch {
        return NextResponse.json(
            {
                success: false,
                message: "Invalid request.",
            },
            { status: 400 }
        );
    }
}