import { NextRequest, NextResponse } from "next/server";
import formidable from "formidable" ;
import { multiStepFormSchema, mapMultiStepFormMail } from "@/lib/formSchemas";
import { sendMail } from "@/lib/mailer";
import fs from "fs";

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(req: NextRequest) {
  const form = formidable({ multiples: false });

  const data = await new Promise<{ fields: any; files: any }>((resolve, reject) => {
    form.parse(req as any, (err, fields, files) => {
      if (err) reject(err);
      else resolve({ fields, files });
    });
  });

  // Validate fields
  const parseResult = multiStepFormSchema.safeParse({
    ...data.fields,
    file: data.files.file,
  });
  if (!parseResult.success) {
    return NextResponse.json({ error: parseResult.error.errors }, { status: 400 });
  }

  // Prepare mail options
  const mailOpts = mapMultiStepFormMail(parseResult.data);

  // Attach file if present
  if (data.files.file) {
    const file = data.files.file;
    mailOpts.attachments = [
      {
        filename: file.originalFilename,
        content: fs.createReadStream(file.filepath),
      },
    ];
  }

  try {
    await sendMail(mailOpts);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
