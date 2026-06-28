import { NextResponse } from "next/server";

import { getUsers } from "@/server/services/users.service";

export async function GET() {
  return NextResponse.json(await getUsers());
}
