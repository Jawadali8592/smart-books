"use server"

import { redirect } from "next/navigation"




export async function routingSSR(route) {

    redirect(route)

}