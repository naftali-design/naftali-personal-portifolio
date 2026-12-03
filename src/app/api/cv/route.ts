import { NextResponse } from "next/server"
import { readFile } from "fs/promises"
import { join } from "path"

const CV_FILENAME = "Naftali_Maina_Mitiini_CV.pdf"
const CV_PATH = join(process.cwd(), "private", CV_FILENAME)

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const download = searchParams.get("download") === "1"

    const file = await readFile(CV_PATH)

    return new NextResponse(file, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": download
          ? `attachment; filename="${CV_FILENAME}"`
          : `inline; filename="${CV_FILENAME}"`,
        "Cache-Control": "private, max-age=3600",
        "Content-Length": String(file.length),
      },
    })
  } catch {
    return new NextResponse("CV not found", { status: 404 })
  }
}
