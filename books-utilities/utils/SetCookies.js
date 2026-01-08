"use server";

import { cookies } from "next/headers";

export async function SetCookieForHideStartupGuide() {
    cookies().set('hidestartupguide', true)
}